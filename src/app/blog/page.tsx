import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PostList from "@/components/PostList";
import TerminalWindow from "@/components/TerminalWindow";
import { site } from "@/data/content";

const description = "Real problems from my homelab: what broke, how I found the cause, and what I changed.";
export const metadata: Metadata = { title: `Blog, ${site.name}`, description, alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 pt-10 sm:pt-16 pb-20">
        <TerminalWindow title="zakaria: blog" command="ls ~/blog">
          <h1 className="text-3xl sm:text-4xl font-bold text-green">Blog</h1>
          <p className="mt-3 max-w-[68ch] text-text-dim">{description}</p>
          <PostList />
        </TerminalWindow>
      </main>
    </>
  );
}
