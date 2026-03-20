import { dbConnect } from '@/lib/db';
import User from '@/lib/models/User';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';

export async function GET(request) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Admin access required' }, { status: 403 });
    }

    const workers = await User.find({ role: 'worker' }).select('-password').sort({ createdAt: -1 });
    return Response.json({ workers });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const token = getTokenFromRequest(request);
    const user = token ? verifyToken(token) : null;
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { name, email, password, phone } = await request.json();
    if (!name || !email || !password) {
      return Response.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    const existing = await User.findOne({ email });
    if (existing) return Response.json({ error: 'Email already registered' }, { status: 409 });

    const worker = await User.create({ name, email, password, phone, role: 'worker' });
    return Response.json({ worker: { id: worker._id, name: worker.name, email: worker.email } }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
