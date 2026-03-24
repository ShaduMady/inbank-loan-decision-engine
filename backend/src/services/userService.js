const USERS = {
  '49002010965': { segment: null, creditModifier: 0, hasDebt: true },
  '49002010976': { segment: 1, creditModifier: 100, hasDebt: false },
  '49002010987': { segment: 2, creditModifier: 300, hasDebt: false },
  '49002010998': { segment: 3, creditModifier: 1000, hasDebt: false },
};

function getUserProfile(personalCode) {
  return USERS[personalCode] || null;
}

module.exports = { getUserProfile };
