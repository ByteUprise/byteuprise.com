import { getPayload } from 'payload';
import configPromise from '../payload.config';
import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

interface AdminUser {
    id: string;
    email: string;
    role: string;
    token?: string;
}

export const loginAdmin = async (req: NextRequest) => {
    console.log("Login function triggered");

    try {
        const payload = await getPayload({ config: configPromise });

        const { email, password } = await req.json();
        if (!email || !password) {
            return {
                status: 400,
                body: { error: 'Email and password are required' },
            };
        }

        const response = await payload.login({
            collection: 'admins',
            data: { email, password },
            req,
        });

        const user: AdminUser = response.user as AdminUser;
        console.log("User logged in:", user);

        const secret = process.env.PAYLOAD_SECRET;
        if (!secret) {
            throw new Error('PAYLOAD_SECRET is not defined');
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            secret,
            { expiresIn: '1h', algorithm: 'HS256' }
        );
        console.log("Generated JWT Token:", token);

        return {
            status: 200,
            body: {
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                },
                token,
            },
        };
    } catch (error) {
        console.error('Login error:', error);
        return {
            status: 401,
            body: { error: 'Invalid email or password' },
        };
    }
};
