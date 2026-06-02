/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  deleteDoc,
  writeBatch
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { Project, Track, VideoClip } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const firebaseService = {
  async saveProject(project: Project) {
    if (!auth.currentUser) throw new Error('User not authenticated');
    
    const path = `projects/${project.id}`;
    try {
      const batch = writeBatch(db);
      
      const projectRef = doc(db, 'projects', project.id);
      batch.set(projectRef, {
        id: project.id,
        userId: auth.currentUser.uid,
        name: project.name,
        width: project.width,
        height: project.height,
        fps: project.fps,
        duration: project.duration,
        updatedAt: serverTimestamp(),
        createdAt: serverTimestamp(), // security rules handle existing createdAt
      });

      // Saving tracks and clips would be more complex (subcollections)
      // For this demo, we can simplify by storing tracks as a field if small enough, 
      // but the blueprint says subcollections. Let's stick to the blueprint.
      
      for (const track of project.tracks) {
        const trackRef = doc(db, `projects/${project.id}/tracks`, track.id);
        batch.set(trackRef, {
          id: track.id,
          name: track.name,
          type: track.type,
          isLocked: track.isLocked,
          isHidden: track.isHidden
        });

        for (const clip of track.clips) {
          const clipRef = doc(db, `projects/${project.id}/tracks/${track.id}/clips`, clip.id);
          batch.set(clipRef, clip);
        }
      }

      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async getUserProjects() {
    if (!auth.currentUser) return [];
    const path = 'projects';
    try {
      const q = query(
        collection(db, 'projects'),
        where('userId', '==', auth.currentUser.uid),
        orderBy('updatedAt', 'desc')
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => doc.data() as Project);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  }
};
