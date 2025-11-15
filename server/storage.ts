// Storage interface for future use if needed
export interface IStorage {
  // Add storage methods here if needed for future features
}

export class MemStorage implements IStorage {
  constructor() {
    // Initialize storage if needed
  }
}

export const storage = new MemStorage();
