import React from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../hooks/ContentContext'
import TerminalGame from '../components/TerminalGame'

// Standalone visual posts served from /public, outside the content database
const pages = [
  {
    href: '/blog/haci-murat',
    title: 'Hacı Murat: the thistle on the road home',
    date: 'December 2026',
    tags: ['Muses'],
    excerpt: 'A walk through the first page of Tolstoy\'s last novel, flower by flower, until the thistle.',
  },
]

const Blog: React.FC = () => {
  const { content } = useContent()
  const posts = content.blogPosts

  return (
    <div className="page page-blog">
      <div className="page-content">
        <h2 className="section-label">writing</h2>

        {posts.length === 0 && pages.length === 0 ? (
          <>
            <p className="blog-empty-msg">// nothing published yet.</p>
            <p className="blog-empty-sub">play while you wait ↓</p>
            <TerminalGame />
          </>
        ) : (
          <div className="blog-posts">
            {pages.map(page => (
              <div key={page.href} className="blog-post-item">
                <a href={page.href} className="blog-post-link">
                  {page.title}
                </a>
                <div className="blog-post-meta">
                  <span>{page.date}</span>
                  <span className="blog-post-tags">
                    {page.tags.map(t => <span key={t} className="post-tag">{t}</span>)}
                  </span>
                </div>
                <p className="blog-post-excerpt">{page.excerpt}</p>
              </div>
            ))}
            {posts.map(post => (
              <div key={post.id} className="blog-post-item">
                <Link to={`/blog/${post.id}`} className="blog-post-link">
                  {post.title}
                </Link>
                <div className="blog-post-meta">
                  <span>{post.date}</span>
                  {post.tags && post.tags.length > 0 && (
                    <span className="blog-post-tags">
                      {post.tags.map(t => <span key={t} className="post-tag">{t}</span>)}
                    </span>
                  )}
                </div>
                {post.excerpt && (
                  <p className="blog-post-excerpt">{post.excerpt}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Blog
