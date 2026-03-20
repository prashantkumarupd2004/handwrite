import { dbConnect } from '@/lib/db';
import Order from '@/lib/models/Order';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Next.js 15: params is a Promise — must await
    const { id } = await params;

    const order = await Order.findById(id)
      .populate('studentId', 'name email phone')
      .populate('assignedWorker', 'name email');

    if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });

    // Students can only see their own orders
    if (user.role === 'student' && order.studentId._id.toString() !== user.id) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    return Response.json({ order });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Next.js 15: params is a Promise — must await
    const { id } = await params;

    const body = await request.json();
    const { status, rejectionReason } = body;

    const allowedTransitions = {
      admin: ['approved', 'dispatched', 'delivered'],
      worker: ['writing', 'dispatched'],
    };

    if (user.role === 'student') {
      return Response.json({ error: 'Students cannot update order status' }, { status: 403 });
    }

    const allowed = allowedTransitions[user.role] || [];
    if (status && !allowed.includes(status)) {
      return Response.json({ error: `Role '${user.role}' cannot set status to '${status}'` }, { status: 403 });
    }

    const updateData = {};
    if (status) updateData.status = status;
    if (rejectionReason) updateData.rejectionReason = rejectionReason;

    const order = await Order.findByIdAndUpdate(id, updateData, { new: true })
      .populate('studentId', 'name email phone')
      .populate('assignedWorker', 'name email');

    if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });

    return Response.json({ order });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
