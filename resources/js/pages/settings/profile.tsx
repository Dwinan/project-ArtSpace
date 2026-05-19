import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import DeleteUser from '@/components/delete-user';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import ProjectModal from '@/components/project-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import { type FormEventHandler } from 'react';

export default function Profile({
    mustVerifyEmail,
    status,
    projects = [],
}: {
    mustVerifyEmail: boolean;
    status?: string;
    projects?: any[];
}) {
    const { auth } = usePage<any>().props;
    const [selectedProject, setSelectedProject] = useState<any | null>(null);
    const [showAddProject, setShowAddProject] = useState(false);

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: auth.user.name,
        email: auth.user.email,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch('/settings/profile', { preserveScroll: true });
    };

    return (
        <>
            <Head title="Profile settings" />

            <h1 className="sr-only">Profile settings</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Profile information"
                    description="Update your name and email address"
                />

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            className="mt-1 block w-full"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            autoComplete="name"
                            placeholder="Full name"
                        />
                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            className="mt-1 block w-full"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            autoComplete="username"
                            placeholder="Email address"
                        />
                        <InputError className="mt-2" message={errors.email} />
                    </div>

                    {mustVerifyEmail && auth.user.email_verified_at === null && (
                        <div>
                            <p className="-mt-4 text-sm text-muted-foreground">
                                Your email address is unverified.{' '}
                                <Link
                                    href={send()}
                                    as="button"
                                    className="text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                                >
                                    Click here to resend the verification email.
                                </Link>
                            </p>
                            {status === 'verification-link-sent' && (
                                <div className="mt-2 text-sm font-medium text-green-600">
                                    A new verification link has been sent to your email address.
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex items-center gap-4">
                        <Button disabled={processing} data-test="update-profile-button">
                            Save
                        </Button>
                        {recentlySuccessful && (
                            <p className="text-sm text-muted-foreground">Saved.</p>
                        )}
                    </div>
                </form>
            </div>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Projects"
                    description="Manage your projects and portfolio links"
                />

                <button
                    onClick={() => setShowAddProject(true)}
                    className="btn btn-primary btn-sm"
                >
                    + Add Project
                </button>

                {projects && projects.length > 0 ? (
                    <div className="space-y-3">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                onClick={() => setSelectedProject(project)}
                                className="p-4 border border-base-300 rounded-lg hover:bg-base-100 cursor-pointer transition-colors"
                            >
                                <h3 className="font-semibold">{project.title}</h3>
                                {project.description && (
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                        {project.description}
                                    </p>
                                )}
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="text-primary text-xs hover:underline mt-2 block truncate"
                                    >
                                        {project.link}
                                    </a>
                                )}
                                <div className="mt-2 flex items-center gap-2">
                                    <span className={`badge badge-xs ${project.status === 'active' ? 'badge-success' : 'badge-ghost'}`}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-8 text-center bg-base-100 rounded-lg">
                        <p className="text-muted-foreground">No projects yet. Add your first project to get started!</p>
                    </div>
                )}
            </div>

            <ProjectModal
                project={selectedProject || (showAddProject ? {} : null)}
                onClose={() => {
                    setSelectedProject(null);
                    setShowAddProject(false);
                }}
            />

            <DeleteUser />
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
