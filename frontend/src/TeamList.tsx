import React from 'react';
import './index.css';
import jsonData from './CollegeBasketballTeams.json';
import TeamCard from './TeamCard';

const TeamList: React.FC = () => (
  <div>
    <h1>College Basketball Teams</h1>
    <ul>
      {jsonData.teams.map((team, index) => (
        <li key={index}>
          <TeamCard team={team} />
        </li>
      ))}
    </ul>
  </div>
);

export default TeamList;