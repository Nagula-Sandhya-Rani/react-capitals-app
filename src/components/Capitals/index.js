import {Component} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

// Write your code here
class Capital extends Component {
  state = {capitalId: countryAndCapitalsList[0].id}

  onChangeOption = event => {
    this.setState({
      capitalId: event.target.value,
    })
  }

  render() {
    const {capitalId} = this.state

    const selectedCountry = countryAndCapitalsList.find(
      each => each.id === capitalId,
    )

    return (
      <div className="capitals-app-container">
        <div className="capitals-card">
          <h1 className="heading">Countries and Capitals</h1>
          <div className="options-container">
            <select
              className="drop-down-list"
              value={capitalId}
              onChange={this.onChangeOption}
            >
              {countryAndCapitalsList.map(each => (
                <option key={each.id} value={each.id}>
                  {each.capitalDisplayText}
                </option>
              ))}
            </select>
            <p className="qn">is capital of which country</p>
          </div>
          <p className="country">{selectedCountry.country}</p>
        </div>
      </div>
    )
  }
}

export default Capital
