const levels = [
['L1 · UNDERSTANDING','Clarity is the starting point.','People should be able to understand the agreements that affect their lives without becoming legal experts. Transparent, human-reviewed knowledge can help explain what a clause says, what it may mean, and where uncertainty remains.','How do we make explanations useful without hiding uncertainty?'],
['L2 · DECISION','Your preferences become part of the decision.','Understanding creates the possibility of choice. Tools could compare service providers against what matters to you: privacy, ownership, cancellation rights, or other priorities you define. The decision remains yours.','How can comparisons reflect personal values without reducing everything to one score?'],
['L3 · REPRESENTATION','An agent that knows your boundaries.','As agents act and transact on our behalf, they should consider what we are willing to agree to. Representation means clear limits, visible reasoning, and a way for people to review, override, or withdraw an agent’s authority.','What should an agent be allowed to accept, and when must it ask you?'],
['L4 · COLLECTIVE INFLUENCE','Shared concerns can shape better agreements.','Privacy-preserving mechanisms could turn individual preferences into collective signals. Businesses could respond with fairer terms, and communities could help shape standards. Participation should remain voluntary and accountable.','How can collective signals increase influence while protecting individual privacy?']
];
document.querySelectorAll('[data-level]').forEach(button => button.addEventListener('click', () => {
 const data = levels[Number(button.dataset.level)];
 document.querySelectorAll('[data-level]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
 ['level-label','level-title','level-copy'].forEach((id,i) => document.getElementById(id).textContent = data[i]);
 document.getElementById('level-question').textContent = 'An open question: ' + data[3];
}));
