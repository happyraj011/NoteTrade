"use client";
import axios from "axios";
import { Badge, Button, Tooltip, Card } from "flowbite-react";
import Link from "next/link";
import DOMPurify from "dompurify";
import React, { useEffect, useState } from "react";


interface Notes {
  image: string;
  boardName: string;
  className: string;
  subjectName: string;
  price: string;
  score: string;
  certificate: string;
  createdAt: string;
  content: string;
  slug: string;
}

const NotesPage = ({ params }: any) => {
  const [notes, setNotes] = useState<Notes | null>(null);
  const slug = params.slug;

  useEffect(() => {
    if (slug) {
      const fetchNotes = async () => {
        try {
          const res = await axios.post(`/api/getNotes?slug=${slug}`);
          setNotes(res.data.message[0]);
        } catch (error: any) {
          console.log(error.message);
        }
      };
      fetchNotes();
    }
  }, [slug]);

  if (!notes) return <div className="text-center mt-20 text-lg text-slate-800">Loading your notes...</div>;

  return (
    <main className="p-6 flex flex-col max-w-4xl mx-auto min-h-screen bg-slate-50">
      <div className="flex justify-between items-center mb-6">
        <Link href={`/notes`}>
          <Button pill size="sm" className="text-sm bg-indigo-600
           hover:bg-indigo-700 text-white">
            📚 {notes.subjectName}
          </Button>
        </Link>
        <Badge color="warning" size="sm" className="text-sm bg-indigo-50 text-indigo-700">
          🆕 New
        </Badge>
      </div>

      <Card 
        imgSrc={notes.image} 
        imgAlt={`${notes.subjectName} cover`} 
        className="mt-5 p-3 w-full object-cover rounded-lg shadow-lg border border-slate-200 bg-white"
      >
        <h2 className="text-2xl font-extrabold text-center mt-4 text-slate-800">{notes.subjectName}</h2>
      </Card>

      <div className="flex justify-between p-3 border-b border-slate-200 mx-auto w-full max-w-2xl text-sm mt-5 text-slate-600">
        <span>🗓 {new Date(notes.createdAt).toLocaleDateString()}</span>
        <Tooltip content="Estimated reading time">
          <span className="italic">⏱ {Math.ceil(notes.content.length / 1000)} mins read</span>
        </Tooltip>
      </div>

      <section className="flex flex-col p-6 mt-4 max-w-2xl mx-auto w-full bg-white rounded-xl shadow-lg border border-slate-200">
        <h3 className="text-2xl font-bold mb-4 text-center text-slate-700">📖 Notes Details</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-slate-100 rounded-lg shadow-inner text-slate-800">
            <p className="text-lg font-semibold">
              <strong>Board:</strong> {notes.boardName}
            </p>
          </div>
          <div className="p-4 bg-slate-100 rounded-lg shadow-inner text-slate-800">
            <p className="text-lg font-semibold">
              <strong>Class:</strong> {notes.className}
            </p>
          </div>
          <div className="p-4 bg-slate-100 rounded-lg shadow-inner text-slate-800">
            <p className="text-lg font-semibold">
              <strong>Price:</strong> ₹ {notes.price}
            </p>
          </div>
          <div className="p-4 bg-slate-100 rounded-lg shadow-inner text-slate-800">
            <p className="text-lg font-semibold">
              <strong>Score:</strong> {notes.score}%
            </p>
          </div>
        </div>

        <div className="mt-4 text-slate-700 leading-relaxed">
          <h4 className="text-xl font-bold mb-2">📝 About the Notes</h4>
          <div 
            className="p-5 bg-slate-50 rounded-lg shadow-inner text-slate-700" 
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(notes.content) }}
          ></div>
        </div>
      </section>

      <section className="flex flex-col p-6 mt-4 max-w-2xl mx-auto w-full bg-white rounded-xl shadow-lg border border-slate-200">
        <h3 className="text-2xl font-bold mb-2 text-center text-slate-700">🎓 Certificate</h3>
        <p className="text-center text-slate-600 mb-4">View the certificate that comes with these notes.</p>
        <a
          href={notes.certificate}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary self-center"
        >
          View Certificate
        </a>
      </section>

    </main>
  );
};

export default NotesPage;
