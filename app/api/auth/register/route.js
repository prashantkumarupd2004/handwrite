import { dbConnect } from '@/lib/db';
import User from '@/lib/models/User';
import { signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await dbConnect();
    const { name, email, password, phone } = await request.json();

    if (!name || !email || !password) {
      return Response.json({ error: 'Name, email and password are required' }, { status: 400 });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return Response.json({ error: 'Email already registered' }, { status: 409 });
    }

    const user = await User.create({ name, email, password, phone, role: 'student' });
    const token = signToken({ id: user._id, role: user.role, name: user.name });

    return Response.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
