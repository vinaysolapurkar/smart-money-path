'use client';

import { useState, useEffect } from 'react';

interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  replies: Reply[];
  liked: boolean;
}

interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

const defaultPosts: Post[] = [
  {
    id: '1',
    author: 'Alex Rivera',
    avatar: 'AR',
    content: "Finally set up my automation system from Lesson 1 this weekend! Took about 2 hours total. Set up a high-yield savings account with Ally, opened a Roth IRA with Fidelity, and scheduled automatic transfers for the day after each paycheck. For the first time in my life I feel like I have a financial system, not just a pile of accounts. Has anyone else felt this shift?",
    category: 'Wins',
    timestamp: '2 hours ago',
    likes: 52,
    replies: [
      { id: 'r1', author: 'Morgan Chen', content: "Yes! That moment when you realize 'good money decisions' are now just happening automatically is genuinely transformative. Congrats on the setup!", timestamp: '1 hour ago' },
      { id: 'r2', author: 'Jamie Patel', content: "I did this 6 months ago and my savings rate went from 5% to 22% without any extra willpower. The system does the work.", timestamp: '45 min ago' },
    ],
    liked: false,
  },
  {
    id: '2',
    author: 'Casey Brooks',
    avatar: 'CB',
    content: "Question for the group: I have $15,000 in a regular savings account earning 0.01% APY at a big bank. I know I should move it to a HYSA but I keep hesitating because it feels 'risky' somehow. Can anyone who made this switch share their experience? My emergency fund will still be FDIC insured right?",
    category: 'Questions',
    timestamp: '4 hours ago',
    likes: 28,
    replies: [
      { id: 'r3', author: 'Taylor Grant', content: "Yes, completely FDIC insured up to $250k per account. I moved $20k from Chase to Ally last year — took 3 business days for the transfer, now earning 4.5% APY. Do it today, you're losing hundreds of dollars every month you wait.", timestamp: '3 hours ago' },
      { id: 'r4', author: 'Alex Rivera', content: "On $15,000 at 0.01% you're earning $1.50 a year. At 4.5% you'd earn $675. That's $673 in free money annually. The 'risk' feeling is just unfamiliarity — there's no actual risk.", timestamp: '2 hours ago' },
    ],
    liked: false,
  },
  {
    id: '3',
    author: 'Jordan Sterling',
    avatar: 'JS',
    content: "Debt-free milestone! Just made my final credit card payment. $23,000 over 3 years using the avalanche method. The last 6 months were the hardest because the end felt so close but the balance still seemed so large. If you're in the middle of debt payoff and feeling tired — keep going. The freedom on the other side is real.",
    category: 'Wins',
    timestamp: '1 day ago',
    likes: 134,
    replies: [
      { id: 'r5', author: 'Sage Rodriguez', content: "This is exactly what I needed to see today. I'm 18 months into my payoff journey and the motivation was fading. Thank you for sharing this!", timestamp: '22 hours ago' },
      { id: 'r6', author: 'Riley Foster', content: "Congratulations! What are you doing with the freed-up monthly payment?", timestamp: '20 hours ago' },
      { id: 'r7', author: 'Jordan Sterling', content: "@Riley - All of it is going straight to my Roth IRA and taxable investment account. My net worth is about to accelerate like crazy now that I'm not feeding debt interest.", timestamp: '18 hours ago' },
    ],
    liked: false,
  },
  {
    id: '4',
    author: 'Riley Foster',
    avatar: 'RF',
    content: "The conscious spending plan lesson genuinely rewired how I think about money. I used to feel guilty buying anything. Now I've identified my Rich Life (travel 4x/year, excellent food, quality gym) and I'm mercilessly cutting the things that aren't that. Canceled 8 subscriptions, downgraded my car insurance, and am spending more on what actually matters. My satisfaction with my spending went up while my total spending went down.",
    category: 'Discussion',
    timestamp: '2 days ago',
    likes: 89,
    replies: [
      { id: 'r8', author: 'Casey Brooks', content: "Which subscriptions did you cancel? Looking for inspiration on my own audit.", timestamp: '1 day ago' },
      { id: 'r9', author: 'Riley Foster', content: "Hulu (I was on Netflix anyway), Adobe suite I barely used, a meditation app, two gaming services, and a music service (using the free tier now). Total savings: $87/month.", timestamp: '1 day ago' },
    ],
    liked: false,
  },
  {
    id: '5',
    author: 'Sage Rodriguez',
    avatar: 'SR',
    content: "Looking for accountability partners! I'm 28, just started my financial journey. Goals: max my 401k match by Q3, fully fund my Roth IRA by December, build a 6-month emergency fund by end of 2026. Currently at $0 in all three. I know that sounds bad but I'm ready to change. Anyone at a similar starting point want to check in weekly?",
    category: 'Accountability',
    timestamp: '3 days ago',
    likes: 44,
    replies: [
      { id: 'r10', author: 'Avery Webb', content: "I'm in! I'm 26 and basically starting from scratch too. My goal is the same for the Roth IRA and I want to pay off my car by year-end. Let's do this.", timestamp: '2 days ago' },
      { id: 'r11', author: 'Morgan Chen', content: "Where you start doesn't matter — the fact that you're starting is what matters. I was $0 in investments at 30. At 35 I have $85k. Time in the market is what counts.", timestamp: '2 days ago' },
    ],
    liked: false,
  },
];

const categories = ['All', 'Wins', 'Questions', 'Discussion', 'Accountability', 'Resources'];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [newPost, setNewPost] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Discussion');
  const [username, setUsername] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('smp_username');
    if (saved) setUsername(saved);
    const savedPosts = localStorage.getItem('smp_community_posts');
    if (savedPosts) {
      try {
        setPosts(JSON.parse(savedPosts));
      } catch {}
    }
  }, []);

  const handlePost = () => {
    if (!newPost.trim() || !username.trim()) return;
    localStorage.setItem('smp_username', username);
    const post: Post = {
      id: Date.now().toString(),
      author: username,
      avatar: username.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      content: newPost,
      category: newPostCategory,
      timestamp: 'Just now',
      likes: 0,
      replies: [],
      liked: false,
    };
    const updated = [post, ...posts];
    setPosts(updated);
    localStorage.setItem('smp_community_posts', JSON.stringify(updated));
    setNewPost('');
    setShowNewPost(false);
  };

  const handleLike = (postId: string) => {
    const updated = posts.map(p =>
      p.id === postId ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p
    );
    setPosts(updated);
    localStorage.setItem('smp_community_posts', JSON.stringify(updated));
  };

  const filtered = selectedCategory === 'All' ? posts : posts.filter(p => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#0F172A]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] via-[#052e16] to-[#0F172A] py-20 px-4 pt-32">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">Community</p>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            Money Masters Community
          </h1>
          <p className="text-xl text-slate-300 mb-6">
            Connect with {(30000 + posts.length).toLocaleString()} people building their rich lives. Share wins, ask questions, and find accountability partners.
          </p>
          <button
            onClick={() => setShowNewPost(true)}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors"
          >
            Share Your Story
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1E293B] text-slate-400 hover:text-emerald-400 border border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* New Post Form */}
        {showNewPost && (
          <div className="bg-[#1E293B] rounded-2xl border border-emerald-600/20 p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Share with the community</h3>
            {!username && (
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 bg-[#0F172A] border border-slate-700 rounded-xl mb-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            )}
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your progress, ask a question, or find accountability partners..."
              rows={4}
              className="w-full px-4 py-3 bg-[#0F172A] border border-slate-700 rounded-xl mb-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            />
            <div className="flex items-center justify-between">
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value)}
                className="px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowNewPost(false)}
                  className="px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePost}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="space-y-6">
          {filtered.map(post => (
            <div key={post.id} className="bg-[#1E293B] rounded-2xl border border-emerald-600/10 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-white">{post.author}</span>
                    <span className="px-2 py-0.5 bg-emerald-600/10 text-emerald-400 text-xs rounded-full border border-emerald-600/20">{post.category}</span>
                    <span className="text-slate-500 text-sm">{post.timestamp}</span>
                  </div>
                  <p className="text-slate-300 whitespace-pre-line leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 text-sm transition-colors ${
                        post.liked ? 'text-emerald-400' : 'text-slate-500 hover:text-emerald-400'
                      }`}
                    >
                      <svg className="w-5 h-5" fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likes}
                    </button>
                    <span className="text-sm text-slate-500">{post.replies.length} replies</span>
                  </div>

                  {/* Replies */}
                  {post.replies.length > 0 && (
                    <div className="mt-4 ml-4 border-l-2 border-emerald-600/20 pl-4 space-y-3">
                      {post.replies.map(reply => (
                        <div key={reply.id}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-white text-sm">{reply.author}</span>
                            <span className="text-slate-500 text-xs">{reply.timestamp}</span>
                          </div>
                          <p className="text-slate-400 text-sm leading-relaxed">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
