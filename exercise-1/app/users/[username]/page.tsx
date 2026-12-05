import React from 'react'

interface UserProfileProps {
  params: Promise<{
    username: string;
  }>;
}

const UserProfilePage = async ({ params }: UserProfileProps) => {
  const { username } = await params;

  return (
    <div>
      <h1>Welcome, {username}</h1>
    </div>
  );
};

export default UserProfilePage;
