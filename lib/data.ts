import { createClient } from '@/utils/supabase/server';

export interface Profile {
    name: string;
    title: string;
    profilePicture: string;
    bio: string;
}

export interface Experience {
    id: string;
    company: string;
    role: string;
    start_date: string;
    end_date: string;
    description: string;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    lod: string;
    role: string;
    image_url: string;
}

export interface Education {
    id: string;
    degree: string;
    institution: string;
    year: string;
}

export interface Contact {
    phone: string;
    email: string;
    location: string;
    linkedin: string;
}

export interface PortfolioData {
    profile: Profile;
    skills: string[];
    experience: Experience[];
    projects: Project[];
    education: Education[];
    contact: Contact;
}

export async function getPortfolioData(): Promise<PortfolioData> {
    const supabase = await createClient();

    const [
        { data: profile },
        { data: skills },
        { data: experience },
        { data: projects },
        { data: education },
        { data: contact }
    ] = await Promise.all([
        supabase.from('profile').select('*').single(),
        supabase.from('skills').select('name').order('display_order'),
        supabase.from('experience').select('*').order('display_order'),
        supabase.from('projects').select('*').order('display_order'),
        supabase.from('education').select('*').order('display_order'),
        supabase.from('contact').select('*').single()
    ]);

    return {
        profile: profile as Profile || { name: '', title: '', profilePicture: '', bio: '' },
        skills: skills?.map(s => s.name) || [],
        experience: experience as Experience[] || [],
        projects: projects as Project[] || [],
        education: education as Education[] || [],
        contact: contact as Contact || { phone: '', email: '', location: '', linkedin: '' }
    };
}

// NOTE: updatePortfolioData will now be handled by specific CRUD functions for better efficiency with Supabase
