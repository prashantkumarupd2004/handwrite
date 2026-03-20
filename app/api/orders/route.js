import { dbConnect } from '@/lib/db';
import Order from '@/lib/models/Order';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    let query = {};
    if (user.role === 'student') query.studentId = user.id;
    if (user.role === 'worker') query.assignedWorker = user.id;
    // admin sees all

    const orders = await Order.find(query)
      .populate('studentId', 'name email phone')
      .populate('assignedWorker', 'name email')
      .sort({ createdAt: -1 });

    return Response.json({ orders });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user || user.role !== 'student') return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { subject, pages, deadline, penColor, specialInstructions, files } = body;

    if (!subject || !pages || !deadline || !penColor) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const pricePerPage = Number(process.env.PRICE_PER_PAGE) || 15;
    const price = pages * pricePerPage;

    const order = await Order.create({
      studentId: user.id,
      subject,
      pages,
      deadline: new Date(deadline),
      penColor,
      specialInstructions: specialInstructions || '',
      files: files || [],
      price,
      status: 'pending',
    });

    // Notify admin via WhatsApp (optional)
    try {
      const { notifyAdmin } = await import('@/lib/whatsapp');
      await notifyAdmin(`📝 New HandyWrite order!\nStudent: ${user.name}\nSubject: ${subject}\nPages: ${pages}\nDeadline: ${new Date(deadline).toDateString()}\nPrice: ₹${price}`);
    } catch {}

    return Response.json({ order }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
