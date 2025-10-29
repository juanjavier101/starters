import { Component } from '@angular/core';

interface Trait {
  name: string;
  value: number;
  description: string;
}

interface CharacterProfile {
  name: string;
  personalityTraits: Trait[];
  physicalAttributes: Trait[];
}

@Component({
  selector: 'app-character-profile',
  templateUrl: 'character-profile.page.html',
  styleUrls: ['character-profile.page.scss'],
})
export class CharacterProfilePage {
  characterName: string = '';
  showProfile: boolean = false;

  personalityTraits: Trait[] = [
    { name: 'Confidence', value: 2.5, description: 'Self-assurance and boldness' },
    { name: 'Kindness', value: 2.5, description: 'Compassion and empathy' },
    { name: 'Intelligence', value: 2.5, description: 'Mental capacity and wisdom' },
    { name: 'Humor', value: 2.5, description: 'Wit and comedic ability' },
    { name: 'Courage', value: 2.5, description: 'Bravery in face of danger' },
    { name: 'Creativity', value: 2.5, description: 'Imagination and originality' },
    { name: 'Charisma', value: 2.5, description: 'Personal charm and magnetism' },
    { name: 'Patience', value: 2.5, description: 'Tolerance and calmness' },
    { name: 'Ambition', value: 2.5, description: 'Drive and determination' },
    { name: 'Honesty', value: 2.5, description: 'Truthfulness and integrity' }
  ];

  physicalAttributes: Trait[] = [
    { name: 'Height', value: 2.5, description: 'Physical stature' },
    { name: 'Strength', value: 2.5, description: 'Physical power and muscle' },
    { name: 'Agility', value: 2.5, description: 'Nimbleness and grace' },
    { name: 'Attractiveness', value: 2.5, description: 'Physical beauty' },
    { name: 'Endurance', value: 2.5, description: 'Stamina and resilience' },
    { name: 'Speed', value: 2.5, description: 'Quickness and velocity' },
    { name: 'Vision', value: 2.5, description: 'Eyesight quality' },
    { name: 'Hearing', value: 2.5, description: 'Auditory acuity' },
    { name: 'Dexterity', value: 2.5, description: 'Hand-eye coordination' },
    { name: 'Build', value: 2.5, description: 'Body frame and composition' }
  ];

  constructor() {}

  getTraitLevel(value: number): string {
    if (value === 0) return 'None';
    if (value <= 1) return 'Very Low';
    if (value <= 2) return 'Low';
    if (value <= 3) return 'Moderate';
    if (value <= 4) return 'High';
    return 'Very High';
  }

  generateProfile() {
    if (this.characterName.trim()) {
      this.showProfile = true;
    }
  }

  resetProfile() {
    this.characterName = '';
    this.showProfile = false;
    this.personalityTraits.forEach(trait => trait.value = 2.5);
    this.physicalAttributes.forEach(attr => attr.value = 2.5);
  }

  getProfileSummary(): string {
    const dominantTraits = this.personalityTraits
      .filter(t => t.value >= 4)
      .map(t => t.name.toLowerCase())
      .join(', ');

    const weakTraits = this.personalityTraits
      .filter(t => t.value <= 1)
      .map(t => t.name.toLowerCase())
      .join(', ');

    const physicalStrengths = this.physicalAttributes
      .filter(a => a.value >= 4)
      .map(a => a.name.toLowerCase())
      .join(', ');

    let summary = `${this.characterName} is a character with `;

    if (dominantTraits) {
      summary += `exceptional ${dominantTraits}`;
    } else {
      summary += `balanced personality traits`;
    }

    if (physicalStrengths) {
      summary += ` and notable ${physicalStrengths}`;
    }

    if (weakTraits) {
      summary += `. However, they struggle with ${weakTraits}`;
    }

    summary += '.';

    return summary;
  }
}
