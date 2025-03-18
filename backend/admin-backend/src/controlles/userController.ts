import { getPayload } from 'payload';
import configPromise, { ensureUserDBConnected } from '../payload.config';
import { userDB } from '../payload.config';
import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.model';  // Assuming User is exported from the file above

interface DecodedToken {
    id: string;
    email: string;
    role: string;
}

export const getAllUsers = async (req: NextRequest) => {
    try {
        const payload = await getPayload({ config: configPromise });

        const authHeader = req.headers.get('Authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return { status: 401, body: { error: 'Missing or invalid Authorization header' } };
        }

        const token = authHeader.split(' ')[1];

        const secret = process.env.PAYLOAD_SECRET;
        if (!secret) throw new Error('PAYLOAD_SECRET is not defined');

        let decodedToken: DecodedToken;
        try {
            decodedToken = jwt.verify(token, secret, { algorithms: ['HS256'] }) as DecodedToken;
            console.log("decodedToken", decodedToken);
        } catch (err) {
            console.error("Token verification error:", err);
            return { status: 401, body: { error: 'Invalid token' } };
        }

        const user = await payload.findByID({
            collection: 'admins',
            id: decodedToken.id,
        });

        if (!user || user.role !== 'admin') {
            return { status: 403, body: { error: 'Unauthorized: Admin access required' } };
        }

        await ensureUserDBConnected();

        const users = await User.find({});

        return { status: 200, body: { users } };
    } catch (error) {
        console.error('Error fetching users:', error);
        return { status: 500, body: { error: 'Failed to fetch users' } };
    }
};
