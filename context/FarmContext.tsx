import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

export type SoilType = 'Black soil' | 'Red soil' | 'Alluvial soil' | 'Laterite soil';
export type Gender = 'Male' | 'Female' | 'Other';

export interface FarmerProfile {
  name: string;
  age: string;
  gender: Gender;
  language: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  landSize: string;
  soilType: SoilType;
}

interface FarmContextValue {
  profile: FarmerProfile | null;
  isHydrated: boolean;
  saveProfile: (profile: FarmerProfile) => Promise<void>;
  clearProfile: () => Promise<void>;
}

const FarmContext = createContext<FarmContextValue | null>(null);

export function FarmProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('userProfile')
      .then((stored) => {
        if (stored) {
          try {
            setProfile(JSON.parse(stored) as FarmerProfile);
          } catch {
            void AsyncStorage.multiRemove(['userProfile', 'isOnboarded']);
          }
        }
      })
      .finally(() => setIsHydrated(true));
  }, []);

  const value = useMemo<FarmContextValue>(() => ({
    profile,
    isHydrated,
    saveProfile: async (nextProfile) => {
      await AsyncStorage.multiSet([
        ['userProfile', JSON.stringify(nextProfile)],
        ['isOnboarded', 'true'],
      ]);
      setProfile(nextProfile);
    },
    clearProfile: async () => {
      await AsyncStorage.multiRemove(['userProfile', 'isOnboarded']);
      setProfile(null);
    },
  }), [profile, isHydrated]);

  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
}

export function useFarm() {
  const context = useContext(FarmContext);
  if (!context) throw new Error('useFarm must be used inside FarmProvider');
  return context;
}