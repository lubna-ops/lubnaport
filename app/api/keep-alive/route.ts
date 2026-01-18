import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET() {
    try {
        const supabase = await createClient();

        // Simple query to keep the database active
        const { data, error } = await supabase.from('profile').select('id').limit(1);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            status: 'Database connection active',
            timestamp: new Date().toISOString()
        });
    } catch (error: any) {
        console.error('Keep-alive failed:', error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
