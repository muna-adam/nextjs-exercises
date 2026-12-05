import React from 'react'

interface BlogProps {
  params: Promise<{
    slug?: string[];
  }>;
}

const BlogPage = async ({ params }: BlogProps) => {
  const { slug } = await params;

  return (
    <div>
      <h1>You visited: /{slug ? slug.join('/') : ''}</h1>
    </div>
  );
};

export default BlogPage;
