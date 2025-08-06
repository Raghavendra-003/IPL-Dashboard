import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamBannerUrl: '',
    latestMatchDetails: {},
    recentMatches: [],
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  formatMatchData = match => ({
    umpires: match.umpires,
    result: match.result,
    manOfTheMatch: match.man_of_the_match,
    id: match.id,
    date: match.date,
    venue: match.venue,
    competingTeam: match.competing_team,
    competingTeamLogo: match.competing_team_logo,
    firstInnings: match.first_innings,
    secondInnings: match.second_innings,
    matchStatus: match.match_status,
  })

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const latestMatchDetails = this.formatMatchData(data.latest_match_details)
    const recentMatches = data.recent_matches.map(this.formatMatchData)

    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails,
      recentMatches,
      isLoading: false,
    })
  }

  render() {
    const {isLoading, teamBannerUrl, latestMatchDetails, recentMatches} =
      this.state

    return (
      <div className="team-matches-route-container">
        {isLoading ? (
          <div data-testid="loader" className="loader-container">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="team-matches-container">
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <h1 className="latest-matches-heading">Latest Matches</h1>
            <LatestMatch matchDetails={latestMatchDetails} />
            <ul className="recent-matches-list">
              {recentMatches.map(match => (
                <li key={match.id}>
                  <MatchCard matchDetails={match} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
