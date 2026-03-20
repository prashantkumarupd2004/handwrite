import { dbConnect } from '@/lib/db';
import Order from '@/lib/models/Order';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';

export async function POST(request, { params }) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Admin access required' }, { status: 403 });
    }

    // Next.js 15: params is a Promise — must await
    const { id } = await params;

    const { workerId } = await request.json();
    if (!workerId) return Response.json({ error: 'workerId is required' }, { status: 400 });

    const order = await Order.findByIdAndUpdate(
      id,
      { assignedWorker: workerId, status: 'writing' },
      { new: true }
    )
      .populate('studentId', 'name email phone')
      .populate('assignedWorker', 'name email');

    if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });

    return Response.json({ order });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
