import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMutation } from '@apollo/client';
import { UPDATE_PLATFORM_USER } from '../../utils/apis';
import { Pencil } from 'lucide-react';
import { uploadToSupabase } from '../../utils/common';

const ProfileFeature: React.FC = () => {
  const { platformUser, setPlatformUser, authToken } = useAuth();

  const [form, setForm] = useState({
    displayName: platformUser?.displayName || '',
    bio: platformUser?.bio || '',
    profilePicture: platformUser?.profilePicture || '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputFileRef = useRef<HTMLInputElement>(null);

  const [updateUser, { loading, error }] = useMutation(UPDATE_PLATFORM_USER);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await updateUser({
        variables: {
          input: form
        },
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      });

      if (data?.updatePlatformUser?.data) {
        setPlatformUser(data.updatePlatformUser.data);
        setIsEditing(false);
      }
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      const url = await uploadToSupabase(file);
      setForm((prev) => ({ ...prev, profilePicture: url }));
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await uploadToSupabase(file);
      setForm((prev) => ({ ...prev, profilePicture: url }));
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 rounded shadow-md bg-white dark:bg-gray-900 romantic-theme:bg-[var(--romantic-light)]">
      <div className="flex flex-col items-center">
        <div
          className={`relative w-32 h-32 rounded-full overflow-hidden border-4 cursor-pointer ${dragOver
            ? 'border-dashed border-blue-500 romantic-theme:romantic-border'
            : 'border-blue-500 romantic-theme:romantic-border'
            }`}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onClick={isEditing ? () => inputFileRef.current?.click() : undefined}
        >
          <img
            src={form.profilePicture}
            alt="Profile"
            className="w-full h-full object-cover"
          />
          {isEditing && (
            <div className="absolute bottom-2 right-2 bg-white p-1 rounded-full shadow-md">
              <Pencil size={18} className="text-blue-500" />
            </div>
          )}
          <input
            ref={inputFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
        </div>


        <hr className="w-full border-t mt-4 mb-6 border-gray-300 dark:border-gray-600" />

        {isEditing ? (
          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 romantic-theme:text-[var(--romantic-dark)]">
                Display Name
              </label>
              <input
                type="text"
                name="displayName"
                value={form.displayName}
                onChange={handleChange}
                className="w-full border p-2 rounded border-gray-300 romantic-theme:border-[var(--romantic-accent)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 romantic-theme:text-[var(--romantic-dark)]">
                Bio
              </label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                className="w-full border p-2 rounded border-gray-300 romantic-theme:border-[var(--romantic-accent)]"
              />
            </div>

            <button
              type="submit"
              className={`w-full text-white px-4 py-2 rounded ${loading ? 'opacity-50' : ''
                } bg-blue-600 hover:bg-blue-700 romantic-theme:bg-[var(--romantic-accent)] romantic-theme:hover:bg-[var(--romantic-primary)]`}
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Save Changes'}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="w-full text-sm text-gray-500 hover:underline"
            >
              Cancel
            </button>

            {error && <p className="text-red-600 text-sm">Error: {error.message}</p>}
          </form>
        ) : (
          <div className="text-center w-full">
            <h2 className="text-xl font-semibold mb-2 text-gray-800 romantic-theme:text-[var(--romantic-dark)]">
              {form.displayName}
            </h2>
            <p className="text-gray-600 mb-4">{form.bio}</p>
            <button
              onClick={() => setIsEditing(true)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded romantic-theme:bg-[var(--romantic-primary)] romantic-theme:hover:bg-[var(--romantic-accent)]"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileFeature;
