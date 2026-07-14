"use client";

import { useState, type FormEvent } from "react";
import { Card, Button, Input, PageHeader } from "@/components/ui";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { members } from "@/lib/mock-data";

export default function ProfileCardPage() {
  const initialMember = members[0];

  const [profile, setProfile] = useLocalStorage("profile-card-data", {
    name: initialMember?.name || "",
    role: initialMember?.role || "",
    email: initialMember?.email || "",
  });

  const [errors, setErrors] = useState({ name: "", email: "" });
  const [submittedData, setSubmittedData] = useState<typeof profile | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    let isValid = true;
    const currentErrors = { name: "", email: "" };

    if (!profile.name.trim()) {
      currentErrors.name = "Name is required.";
      isValid = false;
    }

    if (!profile.email.includes("@")) {
      currentErrors.email = "Email must contain an '@' symbol.";
      isValid = false;
    }

    setErrors(currentErrors);

    if (isValid) {
      setSubmittedData(profile);
    }
  }

  return (
    <div className="max-w-md mx-auto p-4 space-y-6">
      <PageHeader 
        title="Profile Card" 
        subtitle="A single member in details" 
      />

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="member-name"
            label="Name"
            value={profile.name}
            onChange={(e) => {
              setProfile({ ...profile, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            error={errors.name} 
          />

          <Input
            id="member-role"
            label="Role"
            value={profile.role}
            onChange={(e) => setProfile({ ...profile, role: e.target.value })}
          />

          <Input
            id="member-email"
            label="Email"
            value={profile.email}
            onChange={(e) => {
              setProfile({ ...profile, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            error={errors.email} 
          />

          <Button type="submit" className="w-full">
            Save Changes
          </Button>
        </form>
      </Card>

      {submittedData && (
        <Card className="p-6 bg-green-50 border-green-200" data-testid="success-summary">
          <h3 className="text-md font-bold text-green-800 mb-2">
            Profile Updated Successfully!
          </h3>
          <div className="space-y-1 text-sm text-green-700">
            <p><strong>Name:</strong> {submittedData.name}</p>
            <p><strong>Role:</strong> {submittedData.role}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
          </div>
        </Card>
      )}
    </div>
  );
}
