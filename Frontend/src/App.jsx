
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const LOST_API = 'http://localhost:9995/lost-items'
const FOUND_API = 'http://localhost:9995/found-items'
const CLAIMS_API = 'http://localhost:9995/claims'

const emptyLostForm = {
  itemName: '',
  description: '',
  category: '',
  lostLocation: '',
  lostDate: ''
}

const emptyFoundForm = {
  itemName: '',
  description: '',
  category: '',
  foundLocation: '',
  foundDate: ''
}

function App() {
  const [lostItems, setLostItems] = useState([])
  const [foundItems, setFoundItems] = useState([])
  const [claims, setClaims] = useState([])

  const [currentLostPage, setCurrentLostPage] = useState(0)
  const [totalLostPages, setTotalLostPages] = useState(0)
  const [totalLostItems, setTotalLostItems] = useState(0)

  const [showLostForm, setShowLostForm] = useState(false)
  const [showFoundForm, setShowFoundForm] = useState(false)

  const [lostFormData, setLostFormData] = useState(emptyLostForm)
  const [foundFormData, setFoundFormData] = useState(emptyFoundForm)

  const [editingLostId, setEditingLostId] = useState(null)
  const [editingFoundId, setEditingFoundId] = useState(null)

  const [searchText, setSearchText] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')

  useEffect(() => {
    fetchLostItems()
  }, [currentLostPage])

  useEffect(() => {
    fetchFoundItems()
    fetchClaims()
  }, [])

  // Fetch lost items using pagination
  const fetchLostItems = async () => {
    try {
      const response = await axios.get(`${LOST_API}/page`, {
        params: { page: currentLostPage }
      })

      setLostItems(response.data.content || [])
      setTotalLostPages(response.data.totalPages || 0)
      setTotalLostItems(response.data.totalElements || 0)
    } catch (error) {
      console.error('Error fetching lost items:', error)
    }
  }

  // Fetch all found items
  const fetchFoundItems = async () => {
    try {
      const response = await axios.get(FOUND_API)
      setFoundItems(response.data || [])
    } catch (error) {
      console.error('Error fetching found items:', error)
    }
  }

  // Fetch all claims
  const fetchClaims = async () => {
    try {
      const response = await axios.get(CLAIMS_API)
      setClaims(response.data || [])
    } catch (error) {
      console.error('Error fetching claims:', error)
    }
  }

  // Submit a claim for a found item
  const handleSubmitClaim = async (item) => {
    const claimDescription = window.prompt(
      `Why are you claiming "${item.itemName}"? Describe details that prove it belongs to you:`
    )

    if (claimDescription === null || !claimDescription.trim()) {
      return
    }

    try {
      await axios.post(CLAIMS_API, {
        userId: 1,
        foundItemId: item.itemId,
        claimDescription: claimDescription.trim()
      })

      alert('Claim submitted successfully! Status: PENDING')
      await fetchClaims()
    } catch (error) {
      console.error('Error submitting claim:', error)

      alert(
        error.response
          ? `Failed to submit claim. Server returned ${error.response.status}.`
          : 'Could not connect to the backend.'
      )
    }
  }

  // Finder reviews a pending claim
  const handleReviewClaim = async (claim, newStatus) => {
    if (claim.status && claim.status !== 'PENDING') {
      alert('This claim has already been reviewed.')
      return
    }

    const action = newStatus === 'APPROVED' ? 'approve' : 'reject'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} claim #${claim.claimId}?`
    )

    if (!confirmed) {
      return
    }

    try {
      await axios.put(`${CLAIMS_API}/${claim.claimId}`, {
        claimId: claim.claimId,
        userId: claim.userId,
        foundItemId: claim.foundItemId,
        claimDescription: claim.claimDescription,
        claimDate: claim.claimDate,
        status: newStatus
      })

      alert(
        newStatus === 'APPROVED'
          ? 'Claim approved successfully!'
          : 'Claim rejected successfully!'
      )

      await fetchClaims()
    } catch (error) {
      console.error('Error reviewing claim:', error)

      alert(
        error.response
          ? `Failed to review claim. Server returned ${error.response.status}.`
          : 'Could not connect to the backend.'
      )
    }
  }

  // Delete a claim
  const handleDeleteClaim = async (claimId) => {
    if (!window.confirm('Are you sure you want to delete this claim?')) {
      return
    }

    try {
      await axios.delete(`${CLAIMS_API}/${claimId}`)
      alert('Claim deleted successfully!')
      await fetchClaims()
    } catch (error) {
      console.error('Error deleting claim:', error)
      alert('Failed to delete claim.')
    }
  }

  const handleLostChange = (event) => {
    const { name, value } = event.target

    setLostFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleFoundChange = (event) => {
    const { name, value } = event.target

    setFoundFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const cancelLostForm = () => {
    setLostFormData({ ...emptyLostForm })
    setEditingLostId(null)
    setShowLostForm(false)
  }

  const cancelFoundForm = () => {
    setFoundFormData({ ...emptyFoundForm })
    setEditingFoundId(null)
    setShowFoundForm(false)
  }

  // Create or update a lost item
  const handleLostSubmit = async (event) => {
    event.preventDefault()

    try {
      const payload = {
        ...lostFormData,
        status: 'LOST'
      }

      if (editingLostId !== null) {
        await axios.put(`${LOST_API}/${editingLostId}`, payload)
        alert('Lost item updated successfully!')
      } else {
        await axios.post(LOST_API, payload)
        alert('Lost item reported successfully!')
      }

      cancelLostForm()
      await fetchLostItems()
    } catch (error) {
      console.error('Error saving lost item:', error)

      alert(
        error.response
          ? `Failed to save lost item. Server returned ${error.response.status}.`
          : 'Could not connect to the backend.'
      )
    }
  }

  // Create or update a found item
  const handleFoundSubmit = async (event) => {
    event.preventDefault()

    try {
      const payload = {
        ...foundFormData,
        status: 'FOUND'
      }

      if (editingFoundId !== null) {
        await axios.put(`${FOUND_API}/${editingFoundId}`, payload)
        alert('Found item updated successfully!')
      } else {
        await axios.post(FOUND_API, payload)
        alert('Found item reported successfully!')
      }

      cancelFoundForm()
      await fetchFoundItems()
    } catch (error) {
      console.error('Error saving found item:', error)

      alert(
        error.response
          ? `Failed to save found item. Server returned ${error.response.status}.`
          : 'Could not connect to the backend.'
      )
    }
  }

  const handleEditLostItem = (item) => {
    setLostFormData({
      itemName: item.itemName || '',
      description: item.description || '',
      category: item.category || '',
      lostLocation: item.lostLocation || '',
      lostDate: item.lostDate || ''
    })

    setEditingLostId(item.itemId)
    setShowLostForm(true)
    setShowFoundForm(false)

    setTimeout(() => {
      document.getElementById('lost-form')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 0)
  }

  const handleEditFoundItem = (item) => {
    setFoundFormData({
      itemName: item.itemName || '',
      description: item.description || '',
      category: item.category || '',
      foundLocation: item.foundLocation || '',
      foundDate: item.foundDate || ''
    })

    setEditingFoundId(item.itemId)
    setShowFoundForm(true)
    setShowLostForm(false)

    setTimeout(() => {
      document.getElementById('found-form')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 0)
  }

  const handleDeleteLostItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this lost item?')) {
      return
    }

    try {
      await axios.delete(`${LOST_API}/${itemId}`)
      alert('Lost item deleted successfully!')

      if (lostItems.length === 1 && currentLostPage > 0) {
        setCurrentLostPage((page) => page - 1)
      } else {
        await fetchLostItems()
      }
    } catch (error) {
      console.error('Error deleting lost item:', error)
      alert('Failed to delete lost item.')
    }
  }

  const handleDeleteFoundItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this found item?')) {
      return
    }

    try {
      await axios.delete(`${FOUND_API}/${itemId}`)
      alert('Found item deleted successfully!')
      await fetchFoundItems()
    } catch (error) {
      console.error('Error deleting found item:', error)
      alert('Failed to delete found item.')
    }
  }

  // Search and category filtering
  const filterItems = (items, locationField) => {
    const query = searchText.trim().toLowerCase()

    return items.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.itemName,
          item.description,
          item.category,
          item[locationField]
        ].some((value) =>
          String(value || '').toLowerCase().includes(query)
        )

      const matchesCategory =
        categoryFilter === 'All' || item.category === categoryFilter

      return matchesSearch && matchesCategory
    })
  }

  const filteredLostItems = filterItems(lostItems, 'lostLocation')
  const filteredFoundItems = filterItems(foundItems, 'foundLocation')

  const openLostForm = () => {
    cancelFoundForm()
    setLostFormData({ ...emptyLostForm })
    setEditingLostId(null)
    setShowLostForm(true)

    setTimeout(() => {
      document.getElementById('report-section')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 0)
  }

  const openFoundForm = () => {
    cancelLostForm()
    setFoundFormData({ ...emptyFoundForm })
    setEditingFoundId(null)
    setShowFoundForm(true)

    setTimeout(() => {
      document.getElementById('report-section')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 0)
  }

  // Display a lost or found item card
  const renderItemCard = (item, type) => {
    const isLost = type === 'lost'
    const location = isLost ? item.lostLocation : item.foundLocation
    const date = isLost ? item.lostDate : item.foundDate

    return (
      <article className="item-card" key={item.itemId}>
        <div className="item-card-top">
          <span className={`item-icon ${isLost ? 'lost-icon' : 'found-icon'}`}>
            {isLost ? '⌕' : '✓'}
          </span>

          <span
            className={`status-badge ${
              isLost ? 'status-lost' : 'status-found'
            }`}
          >
            {isLost ? 'Lost item' : 'Found item'}
          </span>
        </div>

        <h3>{item.itemName}</h3>

        <p className="item-description">
          {item.description || 'No description provided.'}
        </p>

        <div className="item-details">
          <p>
            <span>Category</span>
            <strong>{item.category || 'Other'}</strong>
          </p>

          <p>
            <span>Location</span>
            <strong>{location || 'Not specified'}</strong>
          </p>

          <p>
            <span>Date</span>
            <strong>{date || 'Not specified'}</strong>
          </p>

          <p>
            <span>Status</span>
            <strong>{item.status || (isLost ? 'LOST' : 'FOUND')}</strong>
          </p>
        </div>

        <div className="card-actions">
          {!isLost && (
            <button
              type="button"
              className="button button-green"
              onClick={() => handleSubmitClaim(item)}
            >
              Claim this item
            </button>
          )}

          <button
            type="button"
            className="button button-outline"
            onClick={() =>
              isLost ? handleEditLostItem(item) : handleEditFoundItem(item)
            }
          >
            Edit
          </button>

          <button
            type="button"
            className="button button-danger"
            onClick={() =>
              isLost
                ? handleDeleteLostItem(item.itemId)
                : handleDeleteFoundItem(item.itemId)
            }
          >
            Delete
          </button>
        </div>
      </article>
    )
  }

  // Display the lost-item or found-item form
  const renderForm = (type) => {
    const isLost = type === 'lost'
    const data = isLost ? lostFormData : foundFormData
    const changeHandler = isLost ? handleLostChange : handleFoundChange
    const submitHandler = isLost ? handleLostSubmit : handleFoundSubmit
    const editingId = isLost ? editingLostId : editingFoundId
    const cancelHandler = isLost ? cancelLostForm : cancelFoundForm
    const locationField = isLost ? 'lostLocation' : 'foundLocation'
    const dateField = isLost ? 'lostDate' : 'foundDate'

    return (
      <section
        className="form-panel"
        id={isLost ? 'lost-form' : 'found-form'}
        key={type}
      >
        <div className="form-heading">
          <div>
            <span className="eyebrow">
              {isLost ? 'LOST SOMETHING?' : 'FOUND SOMETHING?'}
            </span>

            <h2>
              {editingId !== null
                ? `Update ${isLost ? 'Lost' : 'Found'} Item`
                : `Report a ${isLost ? 'Lost' : 'Found'} Item`}
            </h2>

            <p>Fill in the details below so the community can help.</p>
          </div>

          <button
            type="button"
            className="close-button"
            aria-label="Close form"
            onClick={cancelHandler}
          >
            ×
          </button>
        </div>

        <form onSubmit={submitHandler} className="item-form">
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor={`${type}-name`}>Item name *</label>
              <input
                id={`${type}-name`}
                name="itemName"
                value={data.itemName}
                onChange={changeHandler}
                placeholder="e.g. Blue backpack"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor={`${type}-category`}>Category *</label>
              <select
                id={`${type}-category`}
                name="category"
                value={data.category}
                onChange={changeHandler}
                required
              >
                <option value="">Select a category</option>
                <option value="Electronics">Electronics</option>
                <option value="Bags">Bags</option>
                <option value="ID Cards">ID Cards</option>
                <option value="Books">Books</option>
                <option value="Jewellery">Jewellery</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-field full-width">
              <label htmlFor={`${type}-description`}>Description *</label>
              <textarea
                id={`${type}-description`}
                name="description"
                value={data.description}
                onChange={changeHandler}
                placeholder="Describe the item, including identifying details..."
                rows="3"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor={`${type}-location`}>
                {isLost ? 'Where did you lose it?' : 'Where did you find it?'} *
              </label>
              <input
                id={`${type}-location`}
                name={locationField}
                value={data[locationField]}
                onChange={changeHandler}
                placeholder="e.g. College library"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor={`${type}-date`}>
                {isLost ? 'Date lost' : 'Date found'} *
              </label>
              <input
                id={`${type}-date`}
                type="date"
                name={dateField}
                value={data[dateField]}
                onChange={changeHandler}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="button button-light"
              onClick={cancelHandler}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={`button ${
                isLost ? 'button-primary' : 'button-green'
              }`}
            >
              {editingId !== null ? 'Save Changes' : 'Submit Report'}
            </button>
          </div>
        </form>
      </section>
    )
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="FindBack home">
          <span className="brand-mark">F</span>
          <span>
            FindBack
            <small>LOST & FOUND COMMUNITY</small>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#lost-items">Lost items</a>
          <a href="#found-items">Found items</a>
          <a href="#claims">Claims</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <button
            className="button button-primary nav-report"
            onClick={openLostForm}
          >
            + Report an item
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-label">
              <span className="live-dot" /> A COMMUNITY THAT CARES
            </span>

            <h1>
              Lost something?
              <br />
              <span>Let's find it back.</span>
            </h1>

            <p>
              A missing item can mean a lot. Report lost belongings,
              share items you've found, and help reunite people with what matters.
            </p>

            <div className="hero-actions">
              <button className="button button-white" onClick={openLostForm}>
                Report lost item <span>→</span>
              </button>

              <button
                className="button button-hero-outline"
                onClick={openFoundForm}
              >
                I found something
              </button>
            </div>

            <div className="hero-trust">
              <span className="trust-icon">✓</span>
              <span>Simple reporting</span>
              <span className="trust-separator">•</span>
              <span>Community-powered</span>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-circle circle-one" />
            <div className="visual-circle circle-two" />

            <div className="visual-card card-back">
              <span className="visual-card-icon">✦</span>
              <div>
                <strong>Lost & found</strong>
                <small>One community, one goal</small>
              </div>
            </div>

            <div className="visual-card card-front">
              <div className="visual-check">✓</div>
              <div>
                <strong>Found it!</strong>
                <small>Every item has a story.</small>
              </div>
              <span className="visual-sparkle">✧</span>
            </div>

            <div className="visual-caption">
              A little help goes a long way.
            </div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Project overview">
          <div className="stat">
            <span className="stat-icon stat-blue">⌕</span>
            <div>
              <strong>{totalLostItems}</strong>
              <span>Lost reports</span>
            </div>
          </div>

          <div className="stat-divider" />

          <div className="stat">
            <span className="stat-icon stat-green">✓</span>
            <div>
              <strong>{foundItems.length}</strong>
              <span>Found reports</span>
            </div>
          </div>

          <div className="stat-divider" />

          <div className="stat">
            <span className="stat-icon stat-purple">♡</span>
            <div>
              <strong>{totalLostItems + foundItems.length}</strong>
              <span>Community reports</span>
            </div>
          </div>
        </section>

        <section className="report-choices" id="report-section">
          <div className="section-heading">
            <span className="eyebrow">HOW CAN WE HELP?</span>
            <h2>Let's get your item noticed.</h2>
            <p>Choose an option to create a report. It only takes a minute.</p>
          </div>

          <div className="choice-grid">
            <article className="choice-card">
              <div className="choice-icon lost-choice-icon">⌕</div>
              <div>
                <h3>I've lost something</h3>
                <p>
                  Tell the community what you're missing and where you last saw it.
                </p>
                <button className="text-link" onClick={openLostForm}>
                  Report a lost item <span>→</span>
                </button>
              </div>
            </article>

            <article className="choice-card">
              <div className="choice-icon found-choice-icon">✓</div>
              <div>
                <h3>I've found something</h3>
                <p>
                  Help someone get their belongings back by sharing what you found.
                </p>
                <button
                  className="text-link green-link"
                  onClick={openFoundForm}
                >
                  Report a found item <span>→</span>
                </button>
              </div>
            </article>
          </div>

          {showLostForm && renderForm('lost')}
          {showFoundForm && renderForm('found')}
        </section>

        <section className="items-section" id="lost-items">
          <div className="section-heading items-heading">
            <span className="eyebrow">THE COMMUNITY BOARD</span>
            <h2>Recently reported items</h2>
            <p>
              Browse reports and see if someone's missing item looks familiar.
            </p>
          </div>

          <div className="search-panel">
            <div className="search-input-wrap">
              <span className="search-icon">⌕</span>
              <input
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search item name, description or location..."
                aria-label="Search items"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Filter by category"
              className="filter-select"
            >
              <option value="All">All categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Bags">Bags</option>
              <option value="ID Cards">ID Cards</option>
              <option value="Books">Books</option>
              <option value="Jewellery">Jewellery</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="list-heading">
            <h3>
              Lost items <span>{filteredLostItems.length}</span>
            </h3>
            <span>Items reported missing</span>
          </div>

          {filteredLostItems.length === 0 ? (
            <div className="empty-state">
              <span>⌕</span>
              <h3>No lost items found</h3>
              <p>Try a different search or report a lost item.</p>
              <button
                className="button button-primary"
                onClick={openLostForm}
              >
                Report lost item
              </button>
            </div>
          ) : (
            <div className="items-grid">
              {filteredLostItems.map((item) =>
                renderItemCard(item, 'lost')
              )}
            </div>
          )}

          {totalLostPages > 0 && (
            <div
              className="pagination-controls"
              aria-label="Lost items pagination"
            >
              <button
                type="button"
                className="button button-outline"
                onClick={() =>
                  setCurrentLostPage((page) => Math.max(page - 1, 0))
                }
                disabled={currentLostPage === 0}
              >
                Previous
              </button>

              <span className="pagination-status">
                Page {currentLostPage + 1} of {totalLostPages}
              </span>

              <button
                type="button"
                className="button button-outline"
                onClick={() =>
                  setCurrentLostPage((page) =>
                    Math.min(page + 1, Math.max(totalLostPages - 1, 0))
                  )
                }
                disabled={currentLostPage >= totalLostPages - 1}
              >
                Next
              </button>
            </div>
          )}

          <div
            className="list-heading found-list-heading"
            id="found-items"
          >
            <h3>
              Found items <span>{filteredFoundItems.length}</span>
            </h3>
            <span>Items waiting to be reunited</span>
          </div>

          {filteredFoundItems.length === 0 ? (
            <div className="empty-state compact-empty">
              <span>✓</span>
              <h3>No found items match</h3>
              <p>Try another search or category.</p>
            </div>
          ) : (
            <div className="items-grid">
              {filteredFoundItems.map((item) =>
                renderItemCard(item, 'found')
              )}
            </div>
          )}
        </section>

        {/* Finder claim review section */}
        <section className="items-section" id="claims">
          <div className="section-heading items-heading">
            <span className="eyebrow">FINDER REVIEW</span>
            <h2>Review submitted claims</h2>
            <p>
              Review the claimant's description before making a decision.
              Approve claims that you believe are valid or reject them if
              the details do not match. Pending claims need your review.
            </p>
          </div>

          {claims.length === 0 ? (
            <div className="empty-state compact-empty">
              <span>♡</span>
              <h3>No claims submitted yet</h3>
              <p>
                Select "Claim this item" on a found item to submit a claim.
              </p>
            </div>
          ) : (
            <div className="items-grid">
              {claims.map((claim) => {
                const claimedItem = foundItems.find(
                  (item) =>
                    Number(item.itemId) === Number(claim.foundItemId)
                )

                const status = String(claim.status || 'PENDING').toUpperCase()
                const isPending = status === 'PENDING'

                return (
                  <article className="item-card" key={claim.claimId}>
                    <div className="item-card-top">
                      <span className="item-icon found-icon">♡</span>

                      <span
                        className={`status-badge ${
                          status === 'APPROVED'
                            ? 'status-found'
                            : status === 'REJECTED'
                              ? 'status-lost'
                              : 'status-pending'
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <h3>
                      {claimedItem?.itemName ||
                        `Found item #${claim.foundItemId}`}
                    </h3>

                    <p className="item-description">
                      <strong>Claim description:</strong>{' '}
                      {claim.claimDescription || 'No description provided.'}
                    </p>

                    <div className="item-details">
                      <p>
                        <span>Claim ID</span>
                        <strong>{claim.claimId}</strong>
                      </p>

                      <p>
                        <span>Claimant user ID</span>
                        <strong>{claim.userId}</strong>
                      </p>

                      <p>
                        <span>Found item ID</span>
                        <strong>{claim.foundItemId}</strong>
                      </p>

                      <p>
                        <span>Claim date</span>
                        <strong>{claim.claimDate || 'Not specified'}</strong>
                      </p>

                      <p>
                        <span>Found item location</span>
                        <strong>
                          {claimedItem?.foundLocation || 'Not available'}
                        </strong>
                      </p>
                    </div>

                    {isPending ? (
                      <div className="card-actions">
                        <button
                          type="button"
                          className="button button-green"
                          onClick={() =>
                            handleReviewClaim(claim, 'APPROVED')
                          }
                        >
                          Approve claim
                        </button>

                        <button
                          type="button"
                          className="button button-danger"
                          onClick={() =>
                            handleReviewClaim(claim, 'REJECTED')
                          }
                        >
                          Reject claim
                        </button>
                      </div>
                    ) : (
                      <p className="item-description">
                        This claim has been reviewed. Final status:{' '}
                        <strong>{status}</strong>
                      </p>
                    )}

                    <div className="card-actions">
                      <button
                        type="button"
                        className="button button-danger"
                        onClick={() => handleDeleteClaim(claim.claimId)}
                      >
                        Delete claim
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">F</div>

          <div className="about-copy">
            <span className="eyebrow">ABOUT FINDBACK</span>
            <h2>
              Small acts of kindness.
              <br />
              Big moments of relief.
            </h2>
            <p>
              FindBack brings people together to report lost belongings and share
              found items. Because returning something important can make someone's day.
            </p>
          </div>

          <div className="about-note">
            <span>“</span>
            <p>What is lost can be found — sometimes with a little help.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">F</span>
          <span>
            FindBack
            <small>LOST & FOUND COMMUNITY</small>
          </span>
        </a>

        <p>Helping belongings find their way home.</p>
        <span className="copyright">© 2026 FindBack</span>
      </footer>
    </div>
  )
}

export default App
