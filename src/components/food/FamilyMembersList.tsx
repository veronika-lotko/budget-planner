"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store";
import { addFamilyMember, removeFamilyMember, updateMemberWeeklyBudget } from "@/store/slices/foodTrackerSlice";
import type { FamilyMember } from "@/types";
import { Button } from "@/components/ui";

interface FamilyMembersListProps {
  members: FamilyMember[];
}

const MEMBER_COLORS = ["#ec4899", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

export const FamilyMembersList = ({ members }: FamilyMembersListProps) => {
  const dispatch = useAppDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newBudget, setNewBudget] = useState("55");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBudget, setEditBudget] = useState("");

  const handleAddMember = () => {
    if (!newName.trim()) return;

    const colorIndex = members.length % MEMBER_COLORS.length;
    dispatch(
      addFamilyMember({
        name: newName.trim(),
        weeklyBudget: parseFloat(newBudget) || 55,
        color: MEMBER_COLORS[colorIndex],
      })
    );

    setNewName("");
    setNewBudget("55");
    setIsAdding(false);
  };

  const handleRemoveMember = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove ${name}?`)) {
      dispatch(removeFamilyMember(id));
    }
  };

  const handleStartEditBudget = (member: FamilyMember) => {
    setEditingId(member.id);
    setEditBudget(member.weeklyBudget.toString());
  };

  const handleSaveBudget = (memberId: string) => {
    dispatch(
      updateMemberWeeklyBudget({
        memberId,
        weeklyBudget: parseFloat(editBudget) || 55,
      })
    );
    setEditingId(null);
    setEditBudget("");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-medium text-gray-600 mb-4">Family Members</h3>

      <div className="space-y-3">
        {members.map((member) => (
          <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-medium text-sm"
                style={{ backgroundColor: member.color }}
              >
                {member.name.charAt(0)}
              </div>
              <span className="font-medium text-gray-900">{member.name}</span>
            </div>

            <div className="flex items-center gap-3">
              {editingId === member.id ? (
                <div className="flex items-center gap-1">
                  <span className="text-sm text-gray-500">€/week:</span>
                  <input
                    type="number"
                    value={editBudget}
                    onChange={(e) => setEditBudget(e.target.value)}
                    onBlur={() => handleSaveBudget(member.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveBudget(member.id);
                      if (e.key === "Escape") setEditingId(null);
                    }}
                    className="w-16 px-2 py-1 text-center border border-blue-500 rounded focus:outline-none"
                    autoFocus
                  />
                </div>
              ) : (
                <button
                  onClick={() => handleStartEditBudget(member)}
                  className="text-sm text-gray-500 hover:bg-gray-200 px-2 py-1 rounded transition-colors"
                >
                  €{member.weeklyBudget}/week
                </button>
              )}

              <button
                onClick={() => handleRemoveMember(member.id, member.name)}
                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}

        {isAdding ? (
          <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
            <input
              type="text"
              placeholder="Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddMember();
                if (e.key === "Escape") setIsAdding(false);
              }}
              className="flex-1 px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              autoFocus
            />
            <span className="text-sm text-gray-500">€/week:</span>
            <input
              type="number"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              className="w-16 px-2 py-1.5 border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <Button size="sm" onClick={handleAddMember}>
              Add
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 w-full py-2 px-3 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Add family member
          </button>
        )}
      </div>
    </div>
  );
};
