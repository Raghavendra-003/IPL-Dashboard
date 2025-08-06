import './index.css'

const MatchCard = ({matchDetails}) => {
  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails
  const statusClassName = matchStatus === 'Won' ? 'match-won' : 'match-lost'

  return (
    <div className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="team-logo"
      />
      <p>{competingTeam}</p>
      <p>{result}</p>
      <p className={statusClassName}>{matchStatus}</p>
    </div>
  )
}

export default MatchCard
