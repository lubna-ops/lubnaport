'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, Reorder, useDragControls } from 'framer-motion';
import {
    LogOut, User, Briefcase, Code, GraduationCap, Mail,
    FolderOpen, Plus, Trash2, Save, Loader2, LayoutDashboard,
    Eye, Settings, Bell, Search, ChevronRight, CheckCircle2,
    HardHat, Upload, Image as ImageIcon, X, Crop, Check, FileText, GripVertical
} from 'lucide-react';
import { uploadFile, deleteFile } from '@/utils/supabase/storage';
import { createClient } from '@/utils/supabase/client';
import ReactCrop, { type Crop as CropType, centerCrop, makeAspectCrop, PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

export default function AdminDashboard() {
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [pendingDeletions, setPendingDeletions] = useState<string[]>([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                router.push('/admin');
                return;
            }

            const response = await fetch('/api/portfolio');
            if (response.ok) {
                const portfolioData = await response.json();
                setData(portfolioData);
            } else {
                router.push('/admin');
            }
        } catch (error) {
            // Error logged on server but kept clean on client for security
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/admin');
        router.refresh();
    };

    const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            // 1. Clean up storage for deleted files
            if (pendingDeletions.length > 0) {
                await Promise.all(pendingDeletions.map(url => deleteFile(url)));
                setPendingDeletions([]);
            }

            // 2. Update Database
            const response = await fetch('/api/portfolio', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                showNotification('System updated and storage optimized');
            } else {
                showNotification('Update failed', 'error');
            }
        } catch (error) {
            showNotification('Network error occurred', 'error');
        } finally {
            setSaving(false);
        }
    };

    // Helper functions for data management
    const addSkill = () => setData((prev: any) => ({ ...prev, skills: [...prev.skills, ''] }));
    const updateSkill = (index: number, value: string) => {
        setData((prev: any) => {
            const newSkills = [...prev.skills];
            newSkills[index] = value;
            return { ...prev, skills: newSkills };
        });
    };
    const removeSkill = (index: number) => setData((prev: any) => ({ ...prev, skills: prev.skills.filter((_: any, i: number) => i !== index) }));

    const addExperience = () => {
        const newExp = { id: Date.now().toString(), company: '', role: '', startDate: '', endDate: '', description: '' };
        setData((prev: any) => ({ ...prev, experience: [newExp, ...prev.experience] }));
    };
    const updateExperience = (id: string, field: string, value: string) => {
        setData((prev: any) => ({ ...prev, experience: prev.experience.map((exp: any) => exp.id === id ? { ...exp, [field]: value } : exp) }));
    };
    const removeExperience = (id: string) => setData((prev: any) => ({ ...prev, experience: prev.experience.filter((exp: any) => exp.id !== id) }));

    const addProject = () => {
        const newProject = { id: Date.now().toString(), name: '', description: '', lod: '', role: '', project_code: '', image_url: '', image_name: '', gallery: [], documents: [] };
        setData((prev: any) => ({ ...prev, projects: [newProject, ...prev.projects] }));
    };
    const updateProject = (id: string, field: string, value: any) => {
        setData((prev: any) => ({ ...prev, projects: prev.projects.map((proj: any) => proj.id === id ? { ...proj, [field]: value } : proj) }));
    };
    const removeProject = (id: string) => {
        setData((prev: any) => {
            const projectToRemove = prev.projects.find((p: any) => p.id === id);
            if (projectToRemove) {
                const urlsToDelete: string[] = [];
                if (projectToRemove.image_url) urlsToDelete.push(projectToRemove.image_url);
                if (projectToRemove.gallery) projectToRemove.gallery.forEach((g: any) => urlsToDelete.push(g.url));
                if (projectToRemove.documents) projectToRemove.documents.forEach((d: any) => urlsToDelete.push(d.url));
                setPendingDeletions(dels => [...dels, ...urlsToDelete]);
            }
            return { ...prev, projects: prev.projects.filter((proj: any) => proj.id !== id) };
        });
    };

    const addEducation = () => {
        const newEdu = { id: Date.now().toString(), degree: '', institution: '', year: '' };
        setData((prev: any) => ({ ...prev, education: [...prev.education, newEdu] }));
    };
    const updateEducation = (id: string, field: string, value: string) => {
        setData((prev: any) => ({ ...prev, education: prev.education.map((edu: any) => edu.id === id ? { ...edu, [field]: value } : edu) }));
    };
    const removeEducation = (id: string) => setData((prev: any) => ({ ...prev, education: prev.education.filter((edu: any) => edu.id !== id) }));

    if (loading) return (
        <div className="min-h-screen bg-engineering-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 border-2 border-blueprint-200 border-dashed rounded-full animate-spin" />
                <div className="absolute inset-2 border-4 border-engineering-900 border-t-transparent rounded-full animate-spin [animation-duration:1.5s]" />
                <HardHat className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blueprint-600" />
            </div>
            <p className="text-engineering-900 font-display font-bold uppercase tracking-[0.2em] text-sm italic">SYS_INITIALIZING_DATALINK</p>
            <div className="mt-4 font-mono text-[10px] text-engineering-400">CONNECTING TO SECURE_DATABASE</div>
        </div>
    );

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'skills', label: 'Skills', icon: Code },
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'projects', label: 'Projects', icon: FolderOpen },
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'contact', label: 'Contact', icon: Mail },
    ];

    return (
        <div className="min-h-screen bg-engineering-50 font-sans flex text-engineering-900 relative selection:bg-blueprint-100 selection:text-blueprint-600">
            {/* Background Architecture */}
            <div className="fixed inset-0 opacity-[0.2] pointer-events-none bg-blueprint-grid" style={{ backgroundSize: '60px 60px' }} />
            <div className="fixed inset-0 opacity-[0.05] pointer-events-none bg-drafting-grid" style={{ backgroundSize: '150px 150px' }} />

            {/* Notifications */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, x: '-50%' }}
                        animate={{ opacity: 1, y: 20, x: '-50%' }}
                        exit={{ opacity: 0, y: -20, x: '-50%' }}
                        className={`fixed top-0 left-1/2 z-[100] px-6 py-3 border rounded-none shadow-technical flex items-center gap-3 backdrop-blur-xl ${notification.type === 'success' ? 'bg-white/90 border-blueprint-500 text-blueprint-700' : 'bg-red-50/90 border-red-500 text-red-700'
                            }`}
                    >
                        <div className={`w-2 h-2 rounded-full ${notification.type === 'success' ? 'bg-blueprint-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest">{notification.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Sidebar Navigation */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-72 bg-engineering-950 text-white transform transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] lg:relative lg:translate-x-0 border-r border-engineering-800 flex flex-col shadow-2xl lg:shadow-none",
                isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-8 border-b border-engineering-800 flex items-center gap-4 bg-engineering-950/50">
                    <div className="w-12 h-12 bg-blueprint-600 text-white rounded-none flex items-center justify-center font-display font-bold text-2xl shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] relative overflow-hidden group">
                        <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                        {data.profile.name[0]}
                    </div>
                    <div>
                        <h1 className="font-display font-bold text-white tracking-tight uppercase leading-none mb-1 text-lg">BIM_PORTAL</h1>
                        <p className="text-[9px] font-mono font-bold uppercase tracking-widest text-blueprint-400 opacity-80 flex items-center gap-2">
                            <span className="w-1 h-1 bg-blueprint-500 rounded-full animate-pulse" /> ADMIN_NODE
                        </p>
                    </div>
                </div>

                <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
                    <div className="flex items-center gap-2 mb-6 px-3">
                        <div className="h-px flex-1 bg-engineering-800" />
                        <p className="text-[8px] font-mono font-bold uppercase tracking-[0.4em] text-engineering-600">Modules</p>
                        <div className="h-px flex-1 bg-engineering-800" />
                    </div>

                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsMobileMenuOpen(false);
                            }}
                            className={cn(
                                "w-full flex items-center gap-4 px-4 py-4 font-display font-bold uppercase text-[10px] tracking-[0.2em] transition-all relative group",
                                activeTab === tab.id
                                    ? 'bg-blueprint-600 text-white shadow-technical'
                                    : 'text-engineering-400 hover:bg-white/5 hover:text-white'
                            )}
                        >
                            <tab.icon className={cn(
                                "w-4 h-4 transition-colors",
                                activeTab === tab.id ? 'text-white' : 'text-engineering-600 group-hover:text-blueprint-400'
                            )} />
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div layoutId="nav-active" className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white mr-2" />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-6 mt-auto border-t border-engineering-800 bg-engineering-950/20">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-3 px-4 py-4 bg-engineering-900/50 text-engineering-500 rounded-none font-mono font-bold text-[9px] uppercase tracking-widest hover:bg-red-950/30 hover:text-red-400 hover:border-red-900/50 border border-transparent transition-all group"
                    >
                        <LogOut className="w-4 h-4" /> Terminate_Session
                    </button>
                </div>
            </aside>

            {/* Mobile View Blur Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 bg-engineering-950/60 backdrop-blur-md z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Main Operational Window */}
            <main className="flex-1 flex flex-col min-w-0 z-10 h-screen overflow-y-auto custom-scrollbar">
                <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-engineering-200 px-6 sm:px-10 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-4 sm:gap-6">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="lg:hidden p-2 text-engineering-600 hover:bg-engineering-100 transition-colors"
                        >
                            <LayoutDashboard className="w-6 h-6" />
                        </button>
                        <div className="hidden sm:block h-8 w-px bg-engineering-100" />
                        <h2 className="text-base sm:text-xl font-display font-bold text-engineering-950 uppercase tracking-tight flex items-center gap-2 sm:gap-3 truncate">
                            <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-blueprint-500 animate-[spin_4s_linear_infinite]" />
                            <span className="opacity-30 font-normal hidden xs:inline">MODULE_LINK //</span> {activeTab}
                        </h2>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-5">
                        <a
                            href="/"
                            target="_blank"
                            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-engineering-50 text-engineering-600 border border-engineering-200 font-mono font-bold uppercase tracking-widest hover:bg-white hover:border-blueprint-400 transition-all text-[9px]"
                        >
                            <Eye className="w-4 h-4 text-blueprint-500" /> Live_View
                        </a>
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="bg-engineering-950 text-white px-5 sm:px-8 py-2.5 sm:py-3 text-[10px] font-bold uppercase tracking-[0.25em] shadow-technical relative group active:scale-95 transition-all overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-blueprint-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <span className="relative z-10 flex items-center gap-2">
                                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                <span className="hidden xs:inline">Save_Changes</span>
                                <span className="xs:hidden">Save</span>
                            </span>
                        </button>
                    </div>
                </header>

                <div className="p-6 sm:p-10 lg:p-16 max-w-6xl mx-auto w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-12"
                        >
                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <div className="bg-white p-6 sm:p-12 border border-engineering-200 shadow-sm space-y-12 relative technical-border">
                                    <div className="corner-accent corner-tl" />
                                    <div className="corner-accent corner-tr" />
                                    <div className="corner-accent corner-bl" />
                                    <div className="corner-accent corner-br" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
                                        <SectionInput label="Identity_Auth_Name" value={data.profile.name} onChange={(v) => setData({ ...data, profile: { ...data.profile, name: v } })} />
                                        <SectionInput label="Designation_Title" value={data.profile.title} onChange={(v) => setData({ ...data, profile: { ...data.profile, title: v } })} />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
                                        <ImageUploadField
                                            label="Profile_Visual_Uri"
                                            value={data.profile.profilePicture}
                                            onUrlChange={(v, old) => {
                                                if (old) setPendingDeletions(dels => [...dels, old]);
                                                setData((prev: any) => ({ ...prev, profile: { ...prev.profile, profilePicture: v } }));
                                            }}
                                        />
                                        <ResumeUploadField
                                            label="Professional_Document_Spec"
                                            value={data.profile.resumeUrl}
                                            onChange={(v, old) => {
                                                if (old) setPendingDeletions(dels => [...dels, old]);
                                                setData((prev: any) => ({ ...prev, profile: { ...prev.profile, resumeUrl: v } }));
                                            }}
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block">Profile_Executive_Summary</label>
                                        <textarea
                                            value={data.profile.bio}
                                            onChange={(e) => setData({ ...data, profile: { ...data.profile, bio: e.target.value } })}
                                            className="w-full p-6 sm:p-8 bg-engineering-50/50 border border-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all text-engineering-900 font-display font-medium text-lg leading-relaxed custom-scrollbar min-h-[250px]"
                                            placeholder="Write a technical biography..."
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Skills Tab */}
                            {activeTab === 'skills' && (
                                <div className="space-y-8">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-l-4 border-engineering-900 pl-6 bg-white p-6 border-y border-r border-engineering-100">
                                        <div>
                                            <h3 className="text-2xl sm:text-3xl font-display font-bold text-engineering-950 uppercase tracking-tight">Technical_Matrix</h3>
                                            <p className="text-[9px] font-mono font-bold text-blueprint-600 uppercase tracking-widest mt-1">Infrastructure_Capabilities</p>
                                        </div>
                                        <button onClick={addSkill} className="w-full sm:w-auto bg-blueprint-600 text-white px-6 py-3 font-display font-bold uppercase text-[10px] tracking-widest shadow-technical hover:bg-blueprint-700 transition-all flex items-center justify-center gap-2 group">
                                            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Add_New_Asset
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {data.skills.map((skill: string, idx: number) => (
                                            <motion.div
                                                layout
                                                key={idx}
                                                className="flex gap-2 group relative bg-white border border-engineering-200 p-2 hover:border-blueprint-400 transition-all"
                                            >
                                                <input
                                                    value={skill}
                                                    onChange={(e) => updateSkill(idx, e.target.value)}
                                                    className="flex-1 px-4 py-4 bg-engineering-50/50 border-none outline-none focus:bg-transparent transition-all font-display font-bold text-engineering-800 text-sm uppercase tracking-tight"
                                                    placeholder="Enter skill identifier..."
                                                />
                                                <button onClick={() => removeSkill(idx)} className="p-4 text-engineering-300 hover:text-red-500 hover:bg-red-50 transition-all">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Experience Tab */}
                            {activeTab === 'experience' && (
                                <div className="space-y-10">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-l-4 border-engineering-900 pl-6 bg-white p-6 border-y border-r border-engineering-100">
                                        <div>
                                            <h3 className="text-2xl sm:text-3xl font-display font-bold text-engineering-950 uppercase tracking-tight">Industrial_History</h3>
                                            <p className="text-[9px] font-mono font-bold text-blueprint-600 uppercase tracking-widest mt-1">Sequential_Project_Lifecycles</p>
                                        </div>
                                        <button onClick={addExperience} className="w-full sm:w-auto bg-blueprint-600 text-white px-6 py-3 font-display font-bold uppercase text-[10px] tracking-widest shadow-technical hover:bg-blueprint-700 transition-all flex items-center justify-center gap-2 group">
                                            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Append_Timeline
                                        </button>
                                    </div>
                                    <div className="space-y-8">
                                        {data.experience.map((exp: any) => (
                                            <motion.div
                                                layout
                                                key={exp.id}
                                                className="bg-white p-6 sm:p-10 border border-engineering-200 shadow-sm space-y-8 relative group technical-border"
                                            >
                                                <div className="absolute top-0 left-0 w-1.5 h-full bg-engineering-100 group-hover:bg-blueprint-500 transition-colors" />
                                                <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 flex-1 w-full">
                                                        <SectionInput label="Corporate_Entity" value={exp.company} onChange={(v) => updateExperience(exp.id, 'company', v)} />
                                                        <SectionInput label="Strategic_Role" value={exp.role} onChange={(v) => updateExperience(exp.id, 'role', v)} />
                                                        <SectionInput label="Commencement_Date" value={exp.startDate} onChange={(v) => updateExperience(exp.id, 'startDate', v)} />
                                                        <SectionInput label="Termination_Date" value={exp.endDate} onChange={(v) => updateExperience(exp.id, 'endDate', v)} />
                                                    </div>
                                                    <button onClick={() => removeExperience(exp.id)} className="p-4 bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white transition-all self-end lg:self-start group/del">
                                                        <Trash2 className="w-5 h-5 group-active/del:scale-90 transition-transform" />
                                                    </button>
                                                </div>
                                                <div className="space-y-4">
                                                    <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block">Project_Operational_Specs</label>
                                                    <textarea
                                                        value={exp.description}
                                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                                        className="w-full p-6 bg-engineering-50/50 border border-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all text-engineering-800 font-display font-medium text-lg italic leading-relaxed"
                                                        rows={4}
                                                        placeholder="Detail your technical contributions..."
                                                    />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Projects Tab */}
                            {activeTab === 'projects' && (
                                <div className="space-y-10">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-l-4 border-engineering-900 pl-6 bg-white p-6 border-y border-r border-engineering-100">
                                        <div>
                                            <h3 className="text-2xl sm:text-3xl font-display font-bold text-engineering-950 uppercase tracking-tight">Blueprint_Catalog</h3>
                                            <p className="text-[9px] font-mono font-bold text-blueprint-600 uppercase tracking-widest mt-1">High_Fidelity_Developments</p>
                                        </div>
                                        <button onClick={addProject} className="w-full sm:w-auto bg-blueprint-600 text-white px-6 py-3 font-display font-bold uppercase text-[10px] tracking-widest shadow-technical hover:bg-blueprint-700 transition-all flex items-center justify-center gap-2 group">
                                            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Catalog_New_Item
                                        </button>
                                    </div>
                                    <Reorder.Group
                                        axis="y"
                                        values={data.projects}
                                        onReorder={(newOrder) => setData((prev: any) => ({ ...prev, projects: newOrder }))}
                                        className="flex flex-col gap-8 lg:gap-10"
                                    >
                                        {data.projects.map((proj: any) => (
                                            <ProjectReorderItem
                                                key={proj.id}
                                                proj={proj}
                                                removeProject={removeProject}
                                                updateProject={updateProject}
                                                setPendingDeletions={setPendingDeletions}
                                            />
                                        ))}
                                    </Reorder.Group>
                                </div>
                            )}

                            {/* Education Tab */}
                            {activeTab === 'education' && (
                                <div className="space-y-10">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-l-4 border-engineering-900 pl-6 bg-white p-6 border-y border-r border-engineering-100">
                                        <div>
                                            <h3 className="text-2xl sm:text-3xl font-display font-bold text-engineering-950 uppercase tracking-tight">Academic_Specs</h3>
                                            <p className="text-[9px] font-mono font-bold text-blueprint-600 uppercase tracking-widest mt-1">Verification_of_Credentials</p>
                                        </div>
                                        <button onClick={addEducation} className="w-full sm:w-auto bg-blueprint-600 text-white px-6 py-3 font-display font-bold uppercase text-[10px] tracking-widest shadow-technical hover:bg-blueprint-700 transition-all flex items-center justify-center gap-2 group">
                                            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Log_Accreditation
                                        </button>
                                    </div>
                                    <div className="space-y-6">
                                        {data.education.map((edu: any) => (
                                            <motion.div
                                                layout
                                                key={edu.id}
                                                className="bg-white p-6 sm:p-10 border border-engineering-200 shadow-sm flex flex-col md:flex-row gap-8 items-end relative group technical-border"
                                            >
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1 w-full">
                                                    <div className="lg:col-span-1">
                                                        <SectionInput label="Auth_Credential_Degree" value={edu.degree} onChange={(v) => updateEducation(edu.id, 'degree', v)} />
                                                    </div>
                                                    <SectionInput label="Certified_Institution" value={edu.institution} onChange={(v) => updateEducation(edu.id, 'institution', v)} />
                                                    <SectionInput label="Conferral_Calendar_Year" value={edu.year} onChange={(v) => updateEducation(edu.id, 'year', v)} />
                                                </div>
                                                <button onClick={() => removeEducation(edu.id)} className="p-4 bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white transition-all w-full md:w-auto flex items-center justify-center">
                                                    <Trash2 className="w-5 h-5 md:w-4 md:h-4" />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Contact Tab */}
                            {activeTab === 'contact' && (
                                <div className="space-y-10">
                                    <div className="border-l-4 border-engineering-900 pl-6 bg-white p-6 border-y border-r border-engineering-100 mb-10">
                                        <h3 className="text-2xl sm:text-3xl font-display font-bold text-engineering-950 uppercase tracking-tight">Communication_Nodes</h3>
                                        <p className="text-[9px] font-mono font-bold text-blueprint-600 uppercase tracking-widest mt-1">Direct_Operational_Endpoints</p>
                                    </div>
                                    <div className="bg-white p-8 sm:p-12 border border-engineering-200 shadow-sm space-y-10 max-w-4xl technical-border relative">
                                        <div className="corner-accent corner-tl" />
                                        <div className="corner-accent corner-br" />
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <SectionInput label="Identity_Auth_Email" value={data.contact.email} onChange={(v) => setData((prev: any) => ({ ...prev, contact: { ...prev.contact, email: v } }))} />
                                            <SectionInput label="Voice_Link_Protocol" value={data.contact.phone} onChange={(v) => setData((prev: any) => ({ ...prev, contact: { ...prev.contact, phone: v } }))} />
                                            <SectionInput label="Geographic_Base_Site" value={data.contact.location} onChange={(v) => setData((prev: any) => ({ ...prev, contact: { ...prev.contact, location: v } }))} />
                                            <SectionInput label="Digital_Relay_LinkedIn" value={data.contact.linkedin} onChange={(v) => setData((prev: any) => ({ ...prev, contact: { ...prev.contact, linkedin: v } }))} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Status Footer */}
                <footer className="mt-auto border-t border-engineering-200 bg-white/50 backdrop-blur-md p-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] font-mono font-bold text-engineering-400 uppercase tracking-widest relative z-10">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blueprint-500 animate-pulse" /> Uplink_Active</span>
                        <span className="opacity-30 xs:inline hidden">|</span>
                        <span className="xs:inline hidden">Node_ID: {data.profile.name.split(' ')[0].toUpperCase()}_OP_01</span>
                    </div>
                    <div>
                        Sys_Time_Ref: {new Date().toLocaleTimeString([], { hour12: false })}
                    </div>
                </footer>
            </main>
        </div>
    );
}

// Helper Components
function ProjectReorderItem({ proj, removeProject, updateProject, setPendingDeletions }: { proj: any, removeProject: (id: string) => void, updateProject: (id: string, field: string, value: any) => void, setPendingDeletions: React.Dispatch<React.SetStateAction<string[]>> }) {
    const controls = useDragControls();

    return (
        <Reorder.Item
            value={proj}
            dragListener={false}
            dragControls={controls}
            whileDrag={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)", zIndex: 50 }}
            className="bg-white p-6 sm:p-10 border border-engineering-200 shadow-sm space-y-8 flex flex-col hover:border-blueprint-400 transition-all technical-border group touch-none"
        >
            <div className="flex justify-between items-center pb-4 border-b border-engineering-100">
                <div className="flex items-center gap-3">
                    <GripVertical
                        className="w-5 h-5 text-engineering-200 cursor-grab active:cursor-grabbing group-hover:text-blueprint-400"
                        onPointerDown={(e) => controls.start(e)}
                    />
                    <div className="h-2 w-12 bg-engineering-100 group-hover:bg-blueprint-500 transition-all" />
                </div>
                <button onClick={() => removeProject(proj.id)} className="text-engineering-200 hover:text-red-500 transition-colors p-2">
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
            <div className="max-h-[600px] overflow-y-auto custom-scrollbar pr-4 -mr-4 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <SectionInput label="Structural_Project_Name" value={proj.name} onChange={(v) => updateProject(proj.id, 'name', v)} />
                    <SectionInput label="Project_Identifier_Code" value={proj.project_code} onChange={(v) => updateProject(proj.id, 'project_code', v)} placeholder="e.g. CIV-LUB-001" />
                </div>
                <div className="space-y-8">
                    <ImageUploadField
                        label="Primary_Blueprint_Capture"
                        value={proj.image_url}
                        name={proj.image_name}
                        onUrlChange={(v, old) => {
                            if (old) setPendingDeletions(dels => [...dels, old]);
                            updateProject(proj.id, 'image_url', v);
                        }}
                        onNameChange={(v) => updateProject(proj.id, 'image_name', v)}
                    />
                </div>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 h-fit">
                    <SectionInput label="LOD_Level" value={proj.lod} onChange={(v) => updateProject(proj.id, 'lod', v)} />
                    <SectionInput label="Operational_Role" value={proj.role} onChange={(v) => updateProject(proj.id, 'role', v)} />
                </div>

                <GalleryUploadField
                    label="Extended_Visual_Gallery"
                    value={proj.gallery || []}
                    onChange={(urls) => updateProject(proj.id, 'gallery', urls)}
                    onRemove={(url) => setPendingDeletions(dels => [...dels, url])}
                />

                <DocumentListField
                    label="Technical_Specifications (PDF)"
                    value={proj.documents || []}
                    onChange={(docs) => updateProject(proj.id, 'documents', docs)}
                    onRemove={(url) => setPendingDeletions(dels => [...dels, url])}
                />

                <div className="flex-1 space-y-4">
                    <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block">BIM_Technical_Analysis</label>
                    <textarea
                        value={proj.description}
                        onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                        className="w-full p-6 bg-engineering-50/50 border border-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all text-engineering-800 font-display font-medium text-base custom-scrollbar min-h-[150px]"
                        rows={5}
                        placeholder="Describe the structural complexity..."
                    />
                </div>
            </div>
        </Reorder.Item>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}

function SectionInput({ label, value, onChange, placeholder = "", type = "text" }: { label: string, value: string, onChange: (v: string) => void, placeholder?: string, type?: string }) {
    return (
        <div className="space-y-3 group">
            <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block group-focus-within:text-blueprint-500 transition-colors">{label}</label>
            <div className="relative">
                <input
                    type={type}
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-engineering-50/50 border border-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all text-engineering-950 font-display font-bold text-sm sm:text-base md:text-lg tracking-tight"
                />
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-blueprint-500 group-focus-within:w-full transition-all duration-500" />
            </div>
        </div>
    );
}

function ImageUploadField({ label, value, name, onUrlChange, onNameChange }: { label: string, value: string, name?: string, onUrlChange: (v: string, old?: string) => void, onNameChange?: (v: string) => void }) {
    const [uploading, setUploading] = useState(false);
    const [cropSource, setCropSource] = useState<string | null>(null);
    const [selectedFileName, setSelectedFileName] = useState<string>('');

    const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setSelectedFileName(file.name);
        const reader = new FileReader();
        reader.addEventListener('load', () => setCropSource(reader.result?.toString() || null));
        reader.readAsDataURL(file);
    };

    const handleCropComplete = async (blob: Blob) => {
        const oldUrl = value;
        setCropSource(null);
        setUploading(true);
        try {
            const file = new File([blob], selectedFileName || 'cropped-image.jpg', { type: 'image/jpeg' });
            const url = await uploadFile(file);
            onUrlChange(url, oldUrl);
            if (onNameChange && !name) {
                onNameChange(selectedFileName);
            }
        } catch (error) {
            alert('Upload failed.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-4 group">
            <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block group-focus-within:text-blueprint-500 transition-colors uppercase">{label}</label>
            <div className="space-y-3">
                {/* Asset Actions & Status */}
                {value && (
                    <div className="flex items-center justify-between px-3 py-2 bg-engineering-100/50 border-l-4 border-blueprint-500 mb-2">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white border border-engineering-200 overflow-hidden shadow-sm">
                                <img src={value} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-mono text-[9px] font-bold text-blueprint-600 uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1 h-1 bg-blueprint-500 rounded-full animate-pulse" /> LIVE_ASSET_LINK
                            </span>
                        </div>
                        <button
                            onClick={() => {
                                if (confirm('Decommission this technical visual?')) {
                                    onUrlChange('', value);
                                    if (onNameChange) onNameChange('');
                                }
                            }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white transition-all font-mono text-[9px] font-bold uppercase tracking-widest"
                        >
                            <Trash2 className="w-3 h-3" /> PURGE
                        </button>
                    </div>
                )}

                <div className="relative group/input">
                    <input
                        type="text"
                        value={value || ''}
                        onChange={(e) => onUrlChange(e.target.value, value)}
                        placeholder="Image URL or upload..."
                        className="w-full pl-4 pr-24 py-3 bg-engineering-50/50 border border-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all text-engineering-950 font-display font-bold text-sm tracking-tight"
                    />
                    <label className="absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer">
                        <div className={cn(
                            "flex items-center gap-2 px-4 py-2 bg-engineering-900 text-white font-display font-bold text-[10px] uppercase tracking-widest hover:bg-blueprint-600 transition-all",
                            uploading && "opacity-50 pointer-events-none"
                        )}>
                            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                            {uploading ? 'SYNC' : 'UPLOAD'}
                        </div>
                        <input type="file" className="hidden" accept="image/*" onChange={onSelectFile} />
                    </label>
                </div>
                {onNameChange && (
                    <input
                        value={name || ''}
                        onChange={(e) => onNameChange(e.target.value)}
                        className="w-full bg-white border border-engineering-100 p-2 font-mono text-[10px] font-bold text-engineering-600 focus:border-blueprint-400 outline-none"
                        placeholder="Capture_Metadata_Name (e.g. Foundation_Plan.jpg)"
                    />
                )}
            </div>
            {cropSource && (
                <ImageCropper
                    src={cropSource}
                    onCancel={() => setCropSource(null)}
                    onComplete={handleCropComplete}
                />
            )}
        </div>
    );
}

function GalleryUploadField({ label, value, onChange, onRemove }: { label: string, value: { url: string, name: string }[], onChange: (v: { url: string, name: string }[]) => void, onRemove?: (url: string) => void }) {
    const [uploading, setUploading] = useState(false);
    const [cropSource, setCropSource] = useState<string | null>(null);
    const [pendingFiles, setPendingFiles] = useState<File[]>([]);

    const onSelectFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const fileList = Array.from(files);
        setPendingFiles(fileList);
        processNextFile(fileList[0]);
    };

    const processNextFile = (file: File) => {
        const reader = new FileReader();
        reader.addEventListener('load', () => setCropSource(reader.result?.toString() || null));
        reader.readAsDataURL(file);
    };

    const handleCropComplete = async (blob: Blob) => {
        const currentFile = pendingFiles[0];
        setCropSource(null);
        setUploading(true);
        try {
            const fileName = currentFile.name || 'gallery-image.jpg';
            const file = new File([blob], fileName, { type: 'image/jpeg' });
            const url = await uploadFile(file);

            const newAsset = { url, name: fileName };
            onChange([...value, newAsset]);

            // Process next file if any
            const rest = pendingFiles.slice(1);
            setPendingFiles(rest);
            if (rest.length > 0) {
                processNextFile(rest[0]);
            }
        } catch (error) {
            alert('Gallery upload failed.');
        } finally {
            if (pendingFiles.length === 1) setUploading(false);
        }
    };

    const removeImage = (index: number) => {
        if (onRemove) onRemove(value[index].url);
        onChange(value.filter((_, i) => i !== index));
    };

    const updateName = (index: number, name: string) => {
        const newValue = [...value];
        newValue[index].name = name;
        onChange(newValue);
    };

    return (
        <div className="space-y-4 group">
            <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block group-focus-within:text-blueprint-500 transition-colors uppercase">{label}</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-4 2xl:grid-cols-6 gap-3 sm:gap-4">
                {value.map((asset, idx) => (
                    <div key={idx} className="space-y-2">
                        <div className="aspect-square bg-engineering-50 border border-engineering-200 relative group/item overflow-hidden shadow-sm hover:border-blueprint-400 transition-all">
                            <img src={asset.url} className="w-full h-full object-cover" />
                            <button
                                onClick={() => removeImage(idx)}
                                className="absolute top-1 right-1 bg-red-500/90 text-white p-1 opacity-100 transition-opacity backdrop-blur-sm shadow-lg"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                        <input
                            value={asset.name}
                            onChange={(e) => updateName(idx, e.target.value)}
                            className="w-full bg-white border border-engineering-100 p-1.5 font-mono text-[9px] font-bold text-engineering-600 focus:border-blueprint-400 outline-none"
                            placeholder="Capture_Name.jpg"
                        />
                    </div>
                ))}
                <label className={cn(
                    "aspect-square border-2 border-dashed border-engineering-200 flex flex-col items-center justify-center gap-1.5 cursor-pointer hover:border-blueprint-400 hover:bg-blueprint-50 transition-all",
                    uploading && "opacity-50 pointer-events-none"
                )}>
                    {uploading ? <Loader2 className="w-5 h-5 animate-spin text-blueprint-500" /> : <Plus className="w-5 h-5 text-engineering-300" />}
                    <span className="text-[9px] font-bold text-engineering-400 uppercase tracking-widest">{uploading ? 'SYNC' : 'ADD'}</span>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={onSelectFiles} />
                </label>
            </div>
            {cropSource && (
                <ImageCropper
                    src={cropSource}
                    onCancel={() => {
                        setCropSource(null);
                        setPendingFiles([]);
                        setUploading(false);
                    }}
                    onComplete={handleCropComplete}
                />
            )}
        </div>
    );
}

function DocumentListField({ label, value, onChange, onRemove }: { label: string, value: { name: string, url: string }[], onChange: (v: { name: string, url: string }[]) => void, onRemove?: (url: string) => void }) {
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const url = await uploadFile(file);
            onChange([...value, { name: file.name, url }]);
        } catch (error) {
            alert('Document upload failed.');
        } finally {
            setUploading(false);
        }
    };

    const removeDoc = (index: number) => {
        if (onRemove) onRemove(value[index].url);
        onChange(value.filter((_, i) => i !== index));
    };

    const updateName = (index: number, name: string) => {
        const newValue = [...value];
        newValue[index].name = name;
        onChange(newValue);
    };

    return (
        <div className="space-y-4 group">
            <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block group-focus-within:text-blueprint-500 transition-colors">{label}</label>
            <div className="space-y-3">
                {value.map((doc, idx) => (
                    <div key={idx} className="flex gap-4 items-center bg-engineering-50 p-3 border border-engineering-200 shadow-sm hover:border-blueprint-400 transition-all group/doc">
                        <div className="w-10 h-10 bg-white border border-engineering-100 flex items-center justify-center text-blueprint-500 shadow-inner">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div className="flex-1 space-y-1">
                            <div className="text-[8px] font-mono font-bold text-engineering-400 uppercase tracking-widest">Metadata_Label</div>
                            <input
                                value={doc.name}
                                onChange={(e) => updateName(idx, e.target.value)}
                                className="w-full bg-white/50 px-2 py-1 border border-transparent focus:border-blueprint-200 focus:bg-white outline-none font-mono text-xs font-bold text-engineering-800 transition-all"
                                placeholder="Enter custom name..."
                            />
                        </div>
                        <button
                            onClick={() => removeDoc(idx)}
                            className="p-3 text-engineering-200 hover:text-red-500 hover:bg-red-50 transition-all rounded"
                            title="Remove Specification"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                ))}
                <label className={cn(
                    "flex items-center justify-center gap-3 p-4 border-2 border-dashed border-engineering-200 cursor-pointer hover:bg-blueprint-50 hover:border-blueprint-400 transition-all",
                    uploading && "opacity-50 pointer-events-none"
                )}>
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin text-blueprint-500" /> : <Upload className="w-4 h-4 text-engineering-300" />}
                    <span className="text-[10px] font-bold text-engineering-400 uppercase tracking-widest">{uploading ? 'UPLOADING...' : 'UPLOAD_DOCUMENT_SPEC'}</span>
                    <input type="file" className="hidden" accept=".pdf" onChange={handleUpload} />
                </label>
            </div>
        </div>
    );
}

function ResumeUploadField({ label, value, onChange }: { label: string, value: string, onChange: (v: string, old?: string) => void }) {
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Size check: Max 10MB for Resumes
        if (file.size > 10 * 1024 * 1024) {
            alert('Resume file is too large (Max 10MB). Please use a smaller PDF.');
            return;
        }

        const oldUrl = value;
        setUploading(true);
        try {
            const url = await uploadFile(file);
            onChange(url, oldUrl);
            alert('Resume synced successfully!');
        } catch (error) {
            alert('Upload failed. Please ensure the file is a PDF under 10MB.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-3 group">
            <label className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-engineering-400 ml-1 block group-focus-within:text-blueprint-500 transition-colors">{label}</label>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {value && (
                    <a href={value} target="_blank" rel="noopener noreferrer" className="w-20 h-20 bg-engineering-100 border border-engineering-200 p-1 relative group/file overflow-hidden flex items-center justify-center hover:border-blueprint-400 transition-all">
                        <FileText className="w-10 h-10 text-engineering-300" />
                        <div className="absolute inset-0 bg-engineering-950/10 opacity-0 group-hover/file:opacity-100 transition-opacity flex items-center justify-center">
                            <Eye className="w-4 h-4 text-engineering-600" />
                        </div>
                    </a>
                )}
                <div className="flex-1 w-full relative">
                    <input
                        type="text"
                        value={value || ''}
                        onChange={(e) => onChange(e.target.value, value)}
                        placeholder="Resume URL or upload PDF..."
                        className="w-full pl-6 pr-24 py-3 sm:py-4 bg-engineering-50/50 border border-engineering-200 focus:bg-white focus:border-blueprint-500 outline-none transition-all text-engineering-950 font-display font-bold text-sm sm:text-base md:text-lg tracking-tight"
                    />
                    <label className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer">
                        <div className={cn(
                            "flex items-center gap-2 px-3 py-2 bg-engineering-950 text-white text-[9px] font-bold uppercase tracking-widest hover:bg-blueprint-600 transition-all",
                            uploading && "opacity-50 cursor-not-allowed"
                        )}>
                            {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                            <span>{uploading ? 'SYNC...' : 'PDF'}</span>
                        </div>
                        <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} accept=".pdf" />
                    </label>
                </div>
            </div>
        </div>
    );
}

function ImageCropper({ src, onComplete, onCancel }: { src: string, onComplete: (blob: Blob) => void, onCancel: () => void }) {
    const [crop, setCrop] = useState<CropType>();
    const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
    const imgRef = useRef<HTMLImageElement>(null);

    function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
        const { width, height } = e.currentTarget;
        const initialCrop = centerCrop(
            {
                unit: '%',
                width: 90,
                height: 90
            },
            width,
            height
        );
        setCrop(initialCrop);
    }

    async function getCroppedImg() {
        if (!imgRef.current || !completedCrop) return;

        const canvas = document.createElement('canvas');
        const scaleX = imgRef.current.naturalWidth / imgRef.current.width;
        const scaleY = imgRef.current.naturalHeight / imgRef.current.height;
        canvas.width = completedCrop.width * scaleX;
        canvas.height = completedCrop.height * scaleY;
        const ctx = canvas.getContext('2d');

        if (!ctx) return;

        ctx.drawImage(
            imgRef.current,
            completedCrop.x * scaleX,
            completedCrop.y * scaleY,
            completedCrop.width * scaleX,
            completedCrop.height * scaleY,
            0,
            0,
            canvas.width,
            canvas.height
        );

        canvas.toBlob((blob) => {
            if (blob) onComplete(blob);
        }, 'image/jpeg');
    }

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-engineering-950/80 backdrop-blur-md" onClick={onCancel} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white max-w-2xl w-full border border-blueprint-500 shadow-technical relative z-10 flex flex-col max-h-[90vh]"
            >
                <div className="p-4 border-b border-engineering-100 flex justify-between items-center bg-engineering-50">
                    <div className="flex items-center gap-3">
                        <Crop className="w-4 h-4 text-blueprint-600" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-engineering-800">CROP_CALIBRATION_TOOL</span>
                    </div>
                    <button onClick={onCancel} className="text-engineering-400 hover:text-red-500 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-auto p-8 bg-drafting-grid flex items-center justify-center min-h-[300px]" style={{ backgroundSize: '20px 20px' }}>
                    <ReactCrop
                        crop={crop}
                        onChange={(c) => setCrop(c)}
                        onComplete={(c) => setCompletedCrop(c)}
                        circularCrop={false}
                    >
                        <img
                            ref={imgRef}
                            src={src}
                            onLoad={onImageLoad}
                            alt="Crop Preview"
                            className="max-w-full max-h-[50vh] object-contain"
                        />
                    </ReactCrop>
                </div>

                <div className="p-6 bg-white border-t border-engineering-100 flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-engineering-600 hover:bg-engineering-50 transition-all border border-engineering-200"
                    >
                        Discard
                    </button>
                    <button
                        onClick={getCroppedImg}
                        className="px-8 py-2 bg-blueprint-600 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-blueprint-700 transition-all shadow-md flex items-center gap-2"
                    >
                        <Check className="w-4 h-4" /> Finalize_Extraction
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
