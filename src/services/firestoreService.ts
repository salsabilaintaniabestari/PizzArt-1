import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  increment
} from 'firebase/firestore';
import { db } from '../config/firebase';

export interface Ingredient {
  id: string;
  name: string;
  type: 'dough' | 'sauce' | 'cheese' | 'topping' | 'extra';
  price: number;
  image: string;
  available: boolean;
  stock: number;
}

export interface Pizza {
  id?: string;
  userId: string;
  userName: string;
  name: string;
  dough: Ingredient;
  sauce: Ingredient;
  cheese: Ingredient;
  toppings: Ingredient[];
  extras: Ingredient[];
  totalPrice: number;
  image?: string;
  createdAt: Date;
  likes?: number;
  isPublic?: boolean;
}

export interface Order {
  id?: string;
  userId: string;
  userName: string;
  userEmail: string;
  userAddress: string;
  userPhone: string;
  pizzas: Pizza[];
  totalPrice: number;
  paymentMethod: 'cod' | 'ewallet' | 'transfer';
  status: 'pending' | 'processing' | 'delivering' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface Contest {
  id?: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'ended';
  entries?: ContestEntry[];
}

export interface ContestEntry {
  id?: string;
  contestId: string;
  userId: string;
  userName: string;
  pizzaId: string;
  pizza: Pizza;
  votes: number;
  createdAt: Date;
}

export interface CommunityPost {
  id?: string;
  userId: string;
  userName: string;
  pizza: Pizza;
  caption: string;
  likes: number;
  comments: Comment[];
  createdAt: Date;
}

export interface Comment {
  userId: string;
  userName: string;
  text: string;
  createdAt: Date;
}

export const getIngredients = async (): Promise<Ingredient[]> => {
  const querySnapshot = await getDocs(collection(db, 'ingredients'));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ingredient));
};

export const getAvailableIngredients = async (): Promise<Ingredient[]> => {
  const q = query(collection(db, 'ingredients'), where('available', '==', true));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ingredient));
};

export const updateIngredientAvailability = async (ingredientId: string, available: boolean) => {
  await updateDoc(doc(db, 'ingredients', ingredientId), { available });
};

export const updateIngredientStock = async (ingredientId: string, stock: number) => {
  await updateDoc(doc(db, 'ingredients', ingredientId), { stock, available: stock > 0 });
};

export const savePizza = async (pizza: Pizza): Promise<string> => {
  const docRef = await addDoc(collection(db, 'pizzas'), {
    ...pizza,
    createdAt: Timestamp.fromDate(pizza.createdAt)
  });
  return docRef.id;
};

export const getUserPizzas = async (userId: string): Promise<Pizza[]> => {
  const q = query(collection(db, 'pizzas'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate()
  } as Pizza));
};

export const createOrder = async (order: Order): Promise<string> => {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...order,
    createdAt: Timestamp.fromDate(order.createdAt),
    updatedAt: Timestamp.fromDate(order.updatedAt)
  });
  return docRef.id;
};

export const getOrders = async (): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate(),
    updatedAt: doc.data().updatedAt.toDate()
  } as Order));
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate(),
    updatedAt: doc.data().updatedAt.toDate()
  } as Order));
};

export const updateOrderStatus = async (orderId: string, status: Order['status']) => {
  await updateDoc(doc(db, 'orders', orderId), {
    status,
    updatedAt: Timestamp.now()
  });
};

export const getCommunityPosts = async (): Promise<CommunityPost[]> => {
  const q = query(collection(db, 'community'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate()
  } as CommunityPost));
};

export const createCommunityPost = async (post: CommunityPost): Promise<string> => {
  const docRef = await addDoc(collection(db, 'community'), {
    ...post,
    createdAt: Timestamp.fromDate(post.createdAt)
  });
  return docRef.id;
};

export const likeCommunityPost = async (postId: string) => {
  await updateDoc(doc(db, 'community', postId), {
    likes: increment(1)
  });
};

export const addCommentToPost = async (postId: string, comment: Comment) => {
  const postRef = doc(db, 'community', postId);
  const postDoc = await getDoc(postRef);
  const post = postDoc.data() as CommunityPost;

  await updateDoc(postRef, {
    comments: [...(post.comments || []), comment]
  });
};

export const getActiveContests = async (): Promise<Contest[]> => {
  const q = query(collection(db, 'contests'), where('status', '==', 'active'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    startDate: doc.data().startDate.toDate(),
    endDate: doc.data().endDate.toDate()
  } as Contest));
};

export const getContestEntries = async (contestId: string): Promise<ContestEntry[]> => {
  const q = query(
    collection(db, 'contestEntries'),
    where('contestId', '==', contestId),
    orderBy('votes', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate()
  } as ContestEntry));
};

export const submitContestEntry = async (entry: ContestEntry): Promise<string> => {
  const docRef = await addDoc(collection(db, 'contestEntries'), {
    ...entry,
    createdAt: Timestamp.fromDate(entry.createdAt)
  });
  return docRef.id;
};

export const voteContestEntry = async (entryId: string) => {
  await updateDoc(doc(db, 'contestEntries', entryId), {
    votes: increment(1)
  });
};
