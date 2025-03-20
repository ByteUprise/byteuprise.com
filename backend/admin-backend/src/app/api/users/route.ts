import { NextRequest } from 'next/server';
import { getAllUsers } from '../../../controlles/userController';

export const POST = async (req: NextRequest) => {
    const result = await getAllUsers(req);
    return new Response(JSON.stringify(result.body), { status: result.status });
};