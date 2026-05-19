import React, { useEffect, useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Spinner } from '@/components/ui/spinner';

export interface Project {
    id: number;
    title: string;
    description?: string | null;
    link?: string | null;
    status: string;
}

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const isEditing = !!project?.id;
    const { data, setData, post, patch, delete: destroy, processing, errors, reset } = useForm({
        title: project?.title || '',
        description: project?.description || '',
        link: project?.link || '',
        status: project?.status || 'active',
    });

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    useEffect(() => {
        if (!project) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [project, onClose]);

    useEffect(() => {
        if (project?.id) {
            setData({
                title: project.title,
                description: project.description || '',
                link: project.link || '',
                status: project.status,
            });
        } else {
            reset();
        }
        setShowDeleteConfirm(false);
    }, [project]);

    const submitForm = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing && project?.id) {
            patch(`/settings/projects/${project.id}`, {
                onSuccess: () => {
                    onClose();
                },
            });
        } else {
            post('/settings/projects', {
                onSuccess: () => {
                    onClose();
                },
            });
        }
    };

    const handleDelete = () => {
        if (isEditing && project?.id) {
            destroy(`/settings/projects/${project.id}`, {
                onSuccess: () => {
                    onClose();
                },
            });
        }
    };

    if (!project && !isEditing) return null;

    return (
        <div className="modal modal-open" role="dialog" aria-modal="true">
            <div
                className="modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="modal-box relative max-w-2xl p-6 overflow-hidden rounded-2xl shadow-2xl">
                <button
                    className="btn btn-sm btn-circle btn-ghost absolute top-3 right-3 z-10"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold mb-6">
                    {isEditing ? 'Edit Project' : 'Add Project'}
                </h2>

                <form onSubmit={submitForm} className="space-y-4">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Project Title</span>
                        </label>
                        <input
                            type="text"
                            className={`input input-bordered bg-base-200 ${errors.title ? 'input-error' : ''}`}
                            placeholder="Enter project title"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                            required
                        />
                        {errors.title && <span className="text-error text-xs mt-1">{errors.title}</span>}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Description</span>
                        </label>
                        <textarea
                            className={`textarea textarea-bordered bg-base-200 h-24 ${errors.description ? 'textarea-error' : ''}`}
                            placeholder="Describe your project..."
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                        />
                        {errors.description && <span className="text-error text-xs mt-1">{errors.description}</span>}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Project Link</span>
                        </label>
                        <input
                            type="url"
                            className={`input input-bordered bg-base-200 ${errors.link ? 'input-error' : ''}`}
                            placeholder="https://example.com"
                            value={data.link}
                            onChange={e => setData('link', e.target.value)}
                        />
                        {errors.link && <span className="text-error text-xs mt-1">{errors.link}</span>}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Status</span>
                        </label>
                        <select
                            className={`select select-bordered bg-base-200 ${errors.status ? 'select-error' : ''}`}
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        {errors.status && <span className="text-error text-xs mt-1">{errors.status}</span>}
                    </div>

                    {showDeleteConfirm && isEditing ? (
                        <div className="bg-error/10 border border-error rounded-lg p-4">
                            <p className="text-sm font-semibold mb-3">Are you sure you want to delete this project?</p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-sm btn-ghost flex-1"
                                    onClick={() => setShowDeleteConfirm(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-sm btn-error flex-1"
                                    onClick={handleDelete}
                                    disabled={processing}
                                >
                                    {processing && <Spinner />}
                                    Delete
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex gap-2 pt-4">
                            {isEditing && (
                                <button
                                    type="button"
                                    className="btn btn-sm btn-ghost text-error flex-1"
                                    onClick={() => setShowDeleteConfirm(true)}
                                >
                                    Delete
                                </button>
                            )}
                            <button
                                type="button"
                                className="btn btn-sm btn-ghost flex-1"
                                onClick={onClose}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-sm btn-primary flex-1"
                                disabled={processing}
                            >
                                {processing && <Spinner />}
                                {isEditing ? 'Update' : 'Create'}
                            </button>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}
