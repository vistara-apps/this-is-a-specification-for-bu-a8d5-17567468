"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import { Header } from "./components/Header";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/Tabs";
import { GigCard } from "./components/GigCard";
import { ProjectCard } from "./components/ProjectCard";
import { PostGigModal } from "./components/PostGigModal";
import { CreateProjectModal } from "./components/CreateProjectModal";

export default function App() {
  const { setFrameReady, isFrameReady } = useMiniKit();
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  
  const [activeTab, setActiveTab] = useState("gigs");
  const [showPostGigModal, setShowPostGigModal] = useState(false);
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);
  
  // Mock data
  const [gigs, setGigs] = useState([
    {
      id: "1",
      title: "Dog walking needed",
      description: "Need someone to walk my golden retriever for 30 minutes while I'm at work.",
      payment: 25,
      location: "Downtown, 2 blocks from Central Park",
      postedBy: "@sarah_k",
      timeAgo: "2h ago",
    },
    {
      id: "2", 
      title: "Grocery pickup",
      description: "Quick grocery run needed from Whole Foods. List ready, just need pickup and delivery.",
      payment: 15,
      location: "Midtown, near 42nd St",
      postedBy: "@mike_j",
      timeAgo: "4h ago",
    },
    {
      id: "3",
      title: "Moving help - 2 hours",
      description: "Need help moving boxes from apartment to storage unit. Heavy lifting involved.",
      payment: 60,
      location: "Brooklyn Heights",
      postedBy: "@alex_m",
      timeAgo: "6h ago",
    },
  ]);

  const [projects, setProjects] = useState([
    {
      id: "1",
      title: "Community Garden App",
      description: "Building a mobile app to help neighbors coordinate community garden activities and plot assignments.",
      skills: ["React Native", "Design", "Project Management"],
      creator: "@green_thumb",
      timeAgo: "1d ago",
      membersCount: 3,
    },
    {
      id: "2",
      title: "Local Business Directory",
      description: "Creating a comprehensive directory of neighborhood businesses with reviews and events.",
      skills: ["Web Development", "Content Writing", "Marketing"],
      creator: "@community_dev",
      timeAgo: "3d ago", 
      membersCount: 5,
    },
  ]);

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleApplyGig = (gigId: string) => {
    alert(`Applied to gig ${gigId}! The poster will be notified.`);
  };

  const handleJoinProject = (projectId: string) => {
    alert(`Joined project ${projectId}! You'll receive collaboration details soon.`);
  };

  const handlePostGig = (gigData: any) => {
    const newGig = {
      id: Date.now().toString(),
      ...gigData,
      postedBy: "@you",
      timeAgo: "now",
    };
    setGigs([newGig, ...gigs]);
  };

  const handleCreateProject = (projectData: any) => {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      creator: "@you",
      timeAgo: "now",
      membersCount: 1,
    };
    setProjects([newProject, ...projects]);
  };

  return (
    <AppShell>
      <Header />
      
      <div className="mb-6">
        <p className="body text-text-secondary text-center">
          Your neighborhood marketplace for tasks and skills
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger 
            value="gigs" 
            isActive={activeTab === "gigs"}
            onClick={() => setActiveTab("gigs")}
          >
            Micro-Gigs
          </TabsTrigger>
          <TabsTrigger 
            value="projects" 
            isActive={activeTab === "projects"}
            onClick={() => setActiveTab("projects")}
          >
            Projects
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gigs" activeValue={activeTab}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="headline">Available Gigs</h2>
            <button 
              onClick={() => setShowPostGigModal(true)}
              className="btn-primary"
            >
              + Post Gig
            </button>
          </div>
          
          <div className="space-y-4">
            {gigs.map((gig) => (
              <GigCard 
                key={gig.id} 
                gig={gig} 
                onApply={handleApplyGig}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="projects" activeValue={activeTab}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="headline">Skill Projects</h2>
            <button 
              onClick={() => setShowCreateProjectModal(true)}
              className="btn-primary"
            >
              + Create Project
            </button>
          </div>
          
          <div className="space-y-4">
            {projects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onJoin={handleJoinProject}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <PostGigModal 
        isOpen={showPostGigModal}
        onClose={() => setShowPostGigModal(false)}
        onSubmit={handlePostGig}
      />

      <CreateProjectModal 
        isOpen={showCreateProjectModal}
        onClose={() => setShowCreateProjectModal(false)}
        onSubmit={handleCreateProject}
      />

      <footer className="mt-8 pt-4 flex justify-center border-t border-primary/10">
        <button
          className="caption text-text-secondary"
          onClick={() => openUrl("https://base.org/builders/minikit")}
        >
          Built on Base with MiniKit
        </button>
      </footer>
    </AppShell>
  );
}
