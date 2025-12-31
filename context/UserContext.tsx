import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UserProgress {
  [skillId: string]: {
    completed: number[];
    currentLesson: number;
  };
}

interface User {
  name: string;
  email: string;
  progress: UserProgress;
}

interface UserContextType {
  user: User;
  updateProgress: (skillId: string, lessonIndex: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User>({
    name: 'Demo User',
    email: 'demo@henosis.com',
    progress: {}
  });

  const updateProgress = (skillId: string, lessonIndex: number) => {
    setUser(prevUser => ({
      ...prevUser,
      progress: {
        ...prevUser.progress,
        [skillId]: {
          completed: [
            ...(prevUser.progress[skillId]?.completed || []),
            lessonIndex
          ].filter((value, index, self) => self.indexOf(value) === index), // Remove duplicates
          currentLesson: lessonIndex + 1
        }
      }
    }));
  };

  return (
    <UserContext.Provider value={{ user, updateProgress }}>
      {children}
    </UserContext.Provider>
  );
};