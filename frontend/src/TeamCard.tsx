import React from 'react';
import './index.css';

export type Team = {
  school: string;
  name: string;
  city: string;
  state: string;
};

interface TeamCardProps {
  team: Team;
}

const TeamCard: React.FC<TeamCardProps> = ({ team }) => (
  <div className="team-card">
    <h2>{team.school}</h2>
    <p>Mascot Name: {team.name}</p>
    <p>Location: {team.city}, {team.state}</p>
  </div>
);

export default TeamCard;