import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Pizza } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';
import {
  getCommunityPosts,
  likeCommunityPost,
  addCommentToPost,
  CommunityPost,
  Comment
} from '../services/firestoreService';
import { PizzaCanvas } from '../components/PizzaCanvas';

export const Community = () => {
  const { userData } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [commentText, setCommentText] = useState<{ [key: string]: string }>({});
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await getCommunityPosts();
    setPosts(data);
  };

  const handleLike = async (postId: string) => {
    await likeCommunityPost(postId);
    loadPosts();
  };

  const handleComment = async (postId: string) => {
    if (!commentText[postId]?.trim()) return;

    const comment: Comment = {
      userId: userData?.uid || '',
      userName: userData?.name || '',
      text: commentText[postId],
      createdAt: new Date()
    };

    await addCommentToPost(postId, comment);
    setCommentText({ ...commentText, [postId]: '' });
    loadPosts();
  };

  const toggleComments = (postId: string) => {
    setShowComments({ ...showComments, [postId]: !showComments[postId] });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-5xl font-bold text-red-800 text-center mb-8">Pizza Community</h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Share your pizza creations and get inspired by fellow pizza artists!
        </p>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <Pizza className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-xl">No posts yet. Be the first to share your pizza!</p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-8">
            {posts.map(post => (
              <div key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {post.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{post.userName}</h3>
                      <p className="text-gray-500 text-sm">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <h4 className="text-2xl font-bold text-red-800 mb-2">{post.pizza.name}</h4>
                  <p className="text-gray-600 mb-4">{post.caption}</p>

                  <div className="max-w-md mx-auto mb-4">
                    <PizzaCanvas
                      dough={post.pizza.dough}
                      sauce={post.pizza.sauce}
                      cheese={post.pizza.cheese}
                      toppings={post.pizza.toppings}
                      extras={post.pizza.extras}
                    />
                  </div>

                  <div className="flex items-center justify-between py-4 border-t border-gray-200">
                    <button
                      onClick={() => handleLike(post.id!)}
                      className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
                    >
                      <Heart className="w-6 h-6 fill-current" />
                      <span className="font-semibold">{post.likes || 0} Likes</span>
                    </button>

                    <button
                      onClick={() => toggleComments(post.id!)}
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <MessageCircle className="w-6 h-6" />
                      <span className="font-semibold">
                        {post.comments?.length || 0} Comments
                      </span>
                    </button>
                  </div>

                  {showComments[post.id!] && (
                    <div className="border-t border-gray-200 pt-4 space-y-4">
                      {post.comments?.map((comment, idx) => (
                        <div key={idx} className="flex space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {comment.userName.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 bg-gray-100 rounded-lg p-3">
                            <p className="font-semibold text-sm">{comment.userName}</p>
                            <p className="text-gray-700">{comment.text}</p>
                          </div>
                        </div>
                      ))}

                      <div className="flex space-x-3">
                        <input
                          type="text"
                          value={commentText[post.id!] || ''}
                          onChange={(e) =>
                            setCommentText({ ...commentText, [post.id!]: e.target.value })
                          }
                          placeholder="Write a comment..."
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') handleComment(post.id!);
                          }}
                        />
                        <button
                          onClick={() => handleComment(post.id!)}
                          className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
