/**
 * Common TypeScript types used throughout the prototype.  Define your
 * interfaces, enums, and utility types here to avoid repetition and
//  * circular dependencies.
//  */

export interface Persona {
  id: string;
  name: string;
  age: string;
  expertise: string;
  description: string;
  image: string;
  intro: string;
  details: string;
  philosophy: string[];
}

export interface PersonaCardProps{
  id: string;
  name: string;
  age: string;
  expertise: string;
  description: string;
  image: string;
}


export interface ChatMessage {
    id:number;
    sender:"user" | "ai";
    text:string;
}
