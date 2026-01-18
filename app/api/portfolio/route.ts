import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { FALLBACK_DATA } from '@/lib/fallback-data';

export async function GET() {
    try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            console.warn('Supabase credentials missing, using fallback data');
            return NextResponse.json(FALLBACK_DATA);
        }

        const supabase = await createClient();

        const [
            { data: profile, error: profileErr },
            { data: skills, error: skillsErr },
            { data: experience, error: expErr },
            { data: projects, error: projErr },
            { data: education, error: eduErr },
            { data: contact, error: contactErr }
        ] = await Promise.all([
            supabase.from('profile').select('*').order('id', { ascending: true }).limit(1).maybeSingle(),
            supabase.from('skills').select('name').order('display_order'),
            supabase.from('experience').select('*').order('display_order'),
            supabase.from('projects').select('*').order('display_order'),
            supabase.from('education').select('*').order('display_order'),
            supabase.from('contact').select('*').order('id', { ascending: true }).limit(1).maybeSingle()
        ]);

        // If no profile found in DB, return fallback
        if (!profile) {
            console.warn('No profile found in database, using fallback data');
            return NextResponse.json(FALLBACK_DATA);
        }

        return NextResponse.json({
            profile: {
                ...profile,
                profilePicture: profile.profile_picture || profile.profilePicture || FALLBACK_DATA.profile.profilePicture,
                resumeUrl: profile.resume_url || profile.resumeUrl || '/Lubna-dxb.pdf'
            },
            skills: skills?.map(s => s.name) || FALLBACK_DATA.skills,
            experience: experience?.map((exp: any) => ({
                ...exp,
                startDate: exp.start_date,
                endDate: exp.end_date
            })) || FALLBACK_DATA.experience,
            projects: projects?.map((proj: any) => ({
                ...proj,
                project_code: proj.project_code || `CIV-LUB-${proj.id}`,
                image_url: proj.image_url || FALLBACK_DATA.projects[0].image_url,
                image_name: proj.image_name || 'Primary_Capture.jpg',
                gallery: proj.gallery || [],
                documents: proj.documents || []
            })) || FALLBACK_DATA.projects,
            education: education || FALLBACK_DATA.education,
            contact: contact || FALLBACK_DATA.contact
        });
    } catch (error) {
        console.error('Portfolio API Error:', error);
        return NextResponse.json(FALLBACK_DATA);
    }
}

export const revalidate = 60; // Revalidate every 60 seconds

export async function PUT(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const data = await request.json();

        // 1. Update Profile (Find first row, then update or insert)
        if (data.profile) {
            const { data: existingProfile } = await supabase.from('profile')
                .select('id')
                .order('id', { ascending: true })
                .limit(1)
                .maybeSingle();

            const profileData = {
                name: data.profile.name,
                title: data.profile.title,
                profile_picture: data.profile.profilePicture,
                bio: data.profile.bio,
                resume_url: data.profile.resumeUrl
            };

            if (existingProfile) {
                await supabase.from('profile').update(profileData).eq('id', existingProfile.id);
            } else {
                await supabase.from('profile').insert(profileData);
            }
        }

        // 2. Update Contact (Find first row, then update or insert)
        if (data.contact) {
            const { data: existingContact } = await supabase.from('contact')
                .select('id')
                .order('id', { ascending: true })
                .limit(1)
                .maybeSingle();

            const contactData = {
                phone: data.contact.phone,
                email: data.contact.email,
                location: data.contact.location,
                linkedin: data.contact.linkedin
            };

            if (existingContact) {
                await supabase.from('contact').update(contactData).eq('id', existingContact.id);
            } else {
                await supabase.from('contact').insert(contactData);
            }
        }

        // 3. Update Skills (Delete and Re-insert for simplicity in this demo, or do diffing)
        await supabase.from('skills').delete().neq('id', 0); // Clear all
        if (data.skills?.length > 0) {
            await supabase.from('skills').insert(
                data.skills.map((name: string, idx: number) => ({ name, display_order: idx }))
            );
        }

        // 4. Update Experience
        await supabase.from('experience').delete().neq('id', 0);
        if (data.experience?.length > 0) {
            await supabase.from('experience').insert(
                data.experience.map((exp: any, idx: number) => ({
                    company: exp.company,
                    role: exp.role,
                    start_date: exp.startDate || exp.start_date,
                    end_date: exp.endDate || exp.end_date,
                    description: exp.description,
                    display_order: idx
                }))
            );
        }

        // 5. Update Projects
        await supabase.from('projects').delete().neq('id', 0);
        if (data.projects?.length > 0) {
            await supabase.from('projects').insert(
                data.projects.map((proj: any, idx: number) => ({
                    name: proj.name,
                    description: proj.description,
                    lod: proj.lod,
                    role: proj.role,
                    project_code: proj.project_code,
                    image_url: proj.image_url,
                    image_name: proj.image_name,
                    gallery: proj.gallery || [],
                    documents: proj.documents || [],
                    display_order: idx
                }))
            );
        }

        // 6. Update Education
        await supabase.from('education').delete().neq('id', 0);
        if (data.education?.length > 0) {
            await supabase.from('education').insert(
                data.education.map((edu: any, idx: number) => ({
                    degree: edu.degree,
                    institution: edu.institution,
                    year: edu.year,
                    display_order: idx
                }))
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Update error:', error);
        return NextResponse.json({ error: 'Failed to update data' }, { status: 500 });
    }
}
