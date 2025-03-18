import { NextRequest } from 'next/server';
import { loginAdmin } from '../../../../controlles/authController';

export const POST = async (req: NextRequest) => {
    const result = await loginAdmin(req);
    console.log("result", result)
    return new Response(JSON.stringify(result.body), { status: result.status });
};