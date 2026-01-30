import React from 'react';

function Support() {
	return (
		<div className="support-bg">
			<div className="support-card">
				<h2 className="support-title">Need Help?</h2>
				<p className="support-desc">
					Our support team is here for you 24/7! If you have any questions, issues, or feedback, please reach out and we’ll respond as soon as possible.
				</p>
				<div className="support-contact">
					<div className="support-contact-item">📧 Email: <a href="mailto:support@azonmart.com">support@azonmart.com</a></div>
					<div className="support-contact-item">📞 Phone: <a href="tel:+1234567890">+1 234 567 890</a></div>
					<div className="support-contact-item">💬 Live Chat: <span className="support-live">Available</span></div>
				</div>
			</div>
		</div>
	);
}

export default Support;
