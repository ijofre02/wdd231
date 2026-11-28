const spotlightCards = document.querySelector('#spotlight-cards');

async function getMembers() {
  try {
    const response = await fetch('data/members.json');

    if (response.ok) {
      const data = await response.json();

      // Keep only Gold and Silver Members
      const eligibleMembers = data.commerces.filter(member =>
        member.membershipLevel === 2 || member.membershipLevel === 3
      );

      // Choose randomly 2 or 3 members
      eligibleMembers.sort(() => Math.random() -0.5);
      const numberOfSpotlights = Math.floor(Math.random() * 2) + 2;
      const selectedMembers = eligibleMembers.slice(0, numberOfSpotlights);

      displaySpotlights(selectedMembers);
    } else {
      throw new Error("Could not get members data");
    }

  } catch (error) {
    console.error(error);
  }
}

// DISPLAY MEMBERS ON THED PAGE
function displaySpotlights(members) {
  spotlightCards.innerHTML = '';

  members.forEach(member => {
    const card = document.createElement('article');

    const name = document.createElement('h3');
    name.textContent = member.name;

    const image = document.createElement('img');
    image.src = `images/${member.image}`;
    image.alt = member.name;
    image.loading = 'lazy';

    const tagline = document.createElement('p');
    tagline.textContent = member.tagline;

    const membership = document.createElement('p');
    membership.textContent = member.membershipLevel === 3 ? 'Gold Member' : 'Silver Member';

    const website = document.createElement('a');
    website.href = member.website;
    website.textContent = 'Visit Website';
    website.target = '_blank';
    website.rel = 'noopener noreferrer';

    card.classList.add('spotlight-card');

    card.append(name, image, tagline, membership, website);

    spotlightCards.appendChild(card);
  });
}

export { getMembers };