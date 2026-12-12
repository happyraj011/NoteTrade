"use client";
import { Alert, Button, FileInput, Select, TextInput } from "flowbite-react";
import React, { useState, useEffect } from "react";
import { CircularProgressbar } from "react-circular-progressbar";
import { uploadImage } from "@/lib/uploadImage";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

// Dynamically import ReactQuill and Image with { ssr: false }
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import "react-quill/dist/quill.snow.css";
const ImageNoSSR = dynamic(() => import("next/image"), { ssr: false });

export default function Page() {
  const [file, setFile] = useState<File | null>(null);
  const [certificate, setCertificate] = useState<File | null>(null);
  const [imageUploadProgress, setImageUploadProgress] = useState<number | null>(null);
  const [certificateUploadProgress, setCertificateUploadProgress] = useState<number | null>(null);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [publishError, setPublishError] = useState<string | null>(null);

  const router = useRouter();

  // Reusable upload function for both image and certificate
  const handleUpload = async (
    file: File | null,
    type: "image" | "certificate",
    setProgress: React.Dispatch<React.SetStateAction<number | null>>,
    setError: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    if (!file) {
      setError(`Please select a ${type}`);
      return;
    }
    try {
      setError(null);
      setProgress(0);
      const url = await uploadImage(file, setProgress);
      setFormData((prev) => ({ ...prev, [type]: url }));
    } catch (error: any) {
      setError(error.message || `${type} upload failed`);
    } finally {
      setProgress(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.image || !formData.certificate) return setPublishError("Please upload the image and certificate first");
    if (!formData.boardName || formData.boardName === "uncategorised" || !formData.className || formData.className === "uncategorised")
      return setPublishError("Please select board and class");
    if (!formData.content) return setPublishError("Please write the notes content");
    try {
      const res = await fetch("/api/addNotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setPublishError(data.message);
      }
      if (res.ok) {
        setPublishError(null);
        router.push("/");
      }
    } catch (error) {
      setPublishError("Something went wrong");
    }
  };

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
      <h1 className="text-center text-3xl my-7 font-semibold">Add Notes</h1>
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
            placeholder="Score"
            required
            id="score"
            className="flex-1"
            onChange={(e) =>
              setFormData({ ...formData, score: e.target.value })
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
            onClick={() =>
              handleUpload(file, "image", setImageUploadProgress, setImageUploadError)
            }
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
          <ImageNoSSR
            src={formData.image}
            alt="upload"
            width={300} // Set a specific width
            height={200} // Set a specific height
            className="w-full h-72 object-cover"
          />
        )}

        <div className="flex gap-4 items-center justify-between border-2 border-slate-300 border-dashed rounded-xl bg-white p-4">
          <FileInput
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setCertificate(e.target.files[0]);
              }
            }}
          />
          <Button type="button" color="light" size="sm"
            onClick={() =>
              handleUpload(certificate, "certificate", setCertificateUploadProgress, setImageUploadError)
            }
            disabled={certificateUploadProgress !== null}
          >
            {certificateUploadProgress !== null ? (
              <div className="w-16 h-16">
                <CircularProgressbar
                  value={certificateUploadProgress}
                  text={`${certificateUploadProgress || 0}%`}
                />
              </div>
            ) : (
              "Upload Certificate"
            )}
          </Button>
        </div>
        {imageUploadError && <Alert color="failure">{imageUploadError}</Alert>}
        {formData.certificate && (
          <ImageNoSSR
            src={formData.certificate}
            alt="certificate"
            width={300} // Set a specific width
            height={200} // Set a specific height
            className="w-full h-72 object-cover"
          />
        )}

        <div className="flex flex-col gap-4">
          <ReactQuill
            theme="snow"
            placeholder="Write something...."
            className="h-72 mb-12"
            onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))}
          />
        </div>

        {publishError && <Alert color="failure">{publishError}</Alert>}

        <button type="submit" className="btn-primary">
          Publish
        </button>
      </form>
    </div>
  );
}
