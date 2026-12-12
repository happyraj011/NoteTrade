"use client";
import { Alert, Button, FileInput, Select, TextInput } from "flowbite-react";
import React, { useState } from "react";
import { CircularProgressbar } from "react-circular-progressbar";
import { uploadImage } from "@/lib/uploadImage";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "react-circular-progressbar/dist/styles.css";
import "react-quill/dist/quill.snow.css";
import Image from "next/image";

// Dynamically import ReactQuill for client-side rendering
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function Page() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUploadProgress, setImageUploadProgress] = useState<number | null>(null);
    const [imageUploadError, setImageUploadError] = useState<string | number | null>(null);
    const [formData, setFormData] = useState<{ [key: string]: any }>({});
    const [publishError, setPublishError] = useState<string | null>(null);

    const router = useRouter();

    const handleUploadImage = async () => {
        if (!file) {
            setImageUploadError("Please select an image");
            return;
        }
        try {
            setImageUploadError(null);
            setImageUploadProgress(0);
            const url = await uploadImage(file, setImageUploadProgress);
            setFormData((prev) => ({ ...prev, image: url }));
        } catch (error: any) {
            setImageUploadError(error.message || "Image upload failed");
        } finally {
            setImageUploadProgress(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formData.image) return setPublishError("Please upload an image first");
        if (!formData.boardName || formData.boardName === "uncategorised" || !formData.className || formData.className === "uncategorised")
            return setPublishError("Please select board and class");
        if (!formData.content) return setPublishError("Please write the book description");
        try {
            const res = await fetch("/api/addBook", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (!res.ok) {
                setPublishError(data.message);
            } else {
                setPublishError(null);
                router.push("/");
            }
        } catch (error) {
            setPublishError("Something went wrong");
            console.error(error);
        }
    };

    return (
        <div className="p-3 max-w-3xl mx-auto min-h-screen">
            <h1 className="text-center text-3xl my-7 font-semibold">Add a Book</h1>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-4 sm:flex-row justify-between">
                    <TextInput
                        type="text"
                        placeholder="Subject Name"
                        required
                        id="subjectName"
                        className="flex-1"
                        onChange={(e) =>
                            setFormData({ ...formData, subjectName: e.target.value })
                        }
                    />
                    <Select
                        onChange={(e) =>
                            setFormData({ ...formData, boardName: e.target.value })
                        }
                    >
                        <option value="uncategorised">Select your board name</option>
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="State Board">State Board</option>
                    </Select>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row justify-between">
                    <TextInput
                        type="text"
                        placeholder="Price"
                        required
                        id="price"
                        className="flex-1"
                        onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                        }
                    />
                    <Select
                        onChange={(e) =>
                            setFormData({ ...formData, className: e.target.value })
                        }
                    >
                        <option value="uncategorised">Select class</option>
                        {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                                {i + 1}
                            </option>
                        ))}
                    </Select>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row justify-between">
                    <TextInput
                        type="text"
                        placeholder="Edition"
                        required
                        id="edition"
                        className="flex-1"
                        onChange={(e) =>
                            setFormData({ ...formData, edition: e.target.value })
                        }
                    />
                </div>

                <div className="flex gap-4 items-center justify-between border-2 border-slate-300 border-dashed rounded-xl bg-white p-4">
                    <FileInput
                        accept="image/*"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                setFile(e.target.files[0]);
                            }
                        }}
                    />
                    <Button type="button" color="light" size="sm"
                        onClick={handleUploadImage}
                        disabled={imageUploadProgress !== null}
                    >
                        {imageUploadProgress !== null ? (
                            <div className="w-16 h-16">
                                <CircularProgressbar
                                    value={imageUploadProgress}
                                    text={`${imageUploadProgress || 0}%`}
                                />
                            </div>
                        ) : (
                            "Upload Image"
                        )}
                    </Button>
                </div>
                {imageUploadError && <Alert color="failure">{imageUploadError}</Alert>}
                {formData.image && (
                    <Image
                        src={formData.image}
                        alt="Uploaded Image"
                        layout="intrinsic"
                        width={600} // Provide a default width
                        height={400} // Provide a default height
                        className="object-cover"
                    />
                )}

                <ReactQuill
                    theme="snow"
                    placeholder="Write something...."
                    className="h-72 mb-12"
                    onChange={(value) => {
                        setFormData({ ...formData, content: value });
                    }}
                />

                <button type="submit" className="btn-primary">
                    Publish
                </button>

                {publishError && <Alert color="failure">{publishError}</Alert>}
            </form>
        </div>
    );
}
