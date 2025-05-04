import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { TeamMember } from './team.types';
import { TeamMemberModalComponent } from './team-member-modal.component';

@Component({
  selector: 'jhi-team',
  standalone: true,
  imports: [CommonModule, TeamMemberModalComponent],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss'],
})
export class TeamComponent {
  members: TeamMember[] = [
    {
      name: 'James',
      role: 'Society Entity',
      image: '/content/images/James.png',
      responsibility: `Designed the Society Entity to let users explore comprehensive society details, manage events, and write reviews. His work enables role-based access across members, event admins, and society admins.`,
      keyAreas: ['Society Details', 'Event Management', 'Role-based Access', 'Accessibility'],
      skills: ['Angular', 'Spring Boot', 'REST API', 'Accessibility'],
    },
    {
      name: 'Xiangyu',
      role: 'Search Engine Entity',
      image: '/content/images/Xiangyu.png',
      responsibility: `Built a powerful search engine to help users discover societies using similarity-based ranking. His work evaluates titles, taglines, descriptions, and tags with weighted relevance.`,
      keyAreas: ['Search Functionality', 'Similarity Ranking', 'Attribute Weighting', 'DTO Design'],
      skills: ['Angular', 'Java', 'Algorithms', 'UI/UX'],
    },
    {
      name: 'Shize',
      role: 'Quiz Entity',
      image: '/content/images/Shize.png',
      responsibility: `Developed the Quiz Entity to capture user preferences via a personality quiz, laying the foundation for our personalized recommendation system.`,
      keyAreas: ['User Preferences', 'Personality Quiz', 'Recommendation System', 'Data Modelling'],
      skills: ['Angular', 'Java', 'Data Modelling', 'UX Design'],
    },
    {
      name: 'Alex',
      role: 'Analytics Entity',
      image: '/content/images/Alex.png',
      responsibility: `Implemented comprehensive analytics across the platform—from automatic session tracking to detailed dashboards and leaderboards for society admins.`,
      keyAreas: ['Session Tracking', 'Dashboards', 'Leaderboards', 'Data Analytics'],
      skills: ['Angular', 'Java', 'Data Visualization', 'REST API'],
    },
    {
      name: 'Yu',
      role: 'User Entity',
      image: '/content/images/Yu.png',
      responsibility: `Designed and implemented the User Profile module that seamlessly links custom user data with system accounts, enabling smooth navigation and profile management.`,
      keyAreas: ['User Profile', 'API Integration', 'Data Integrity', 'Navigation'],
      skills: ['Angular', 'Spring Boot', 'UI/UX', 'API Integration'],
    },
    {
      name: 'Erica',
      role: 'Events Entity',
      image: '/content/images/Erica.png',
      responsibility: `Designed the Events Entity to display event details clearly while enforcing access controls for event management by authorized admins.`,
      keyAreas: ['Event Display', 'Access Control', 'UI Detailing', 'Responsive Design'],
      skills: ['Angular', 'Spring Boot', 'Security', 'Responsive Design'],
    },
    {
      name: 'Ethan',
      role: 'Accessibility',
      image: '/content/images/Ethan.png',
      responsibility: `Implemented various accessibility features including dark mode, high contrast, reduce motion, live translation, and customizable font sizes.`,
      keyAreas: ['Accessibility Features', 'Dark Mode', 'Translation', 'Custom UI Settings'],
      skills: ['Angular', 'CSS', 'Accessibility', 'UI/UX'],
    },
    {
      name: 'Yuchen',
      role: 'Admin Entity',
      image: '/content/images/Yuchen.png',
      responsibility: `Developed robust administration tools that empower both system and society admins to manage users, societies, and events effectively.`,
      keyAreas: ['Administration Tools', 'User Management', 'Security', 'System Integration'],
      skills: ['Angular', 'Spring Boot', 'Security', 'Admin UI'],
    },
  ];

  // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
  readonly selectedMember$ = new BehaviorSubject<TeamMember | null>(null);

  open(member: TeamMember): void {
    window.location.href = 'http://localhost:9000/';
    //this.selectedMember$.next(member);
    //document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.selectedMember$.next(null);
    document.body.style.overflow = ''; // re-enable scroll
  }
}
