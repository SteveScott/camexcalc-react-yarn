import React from 'react';
import { Link } from 'react-router-dom';

import Footer from './../components/Footer';

const Privacy = () => (
    <main className="content">
        <div style={{margin: '10px', backgroundColor: 'rgba(0,0,0,0.5)', padding: '5px 15px'}}>
            <h2>Privacy Policy</h2>
            <p>Camera Exposure Calculator (CamExCalc), website and Android app. Last updated December 26, 2026.</p>

            <h3>Android app</h3>
            <p>
                The Android app does not collect, store or share any personal information. It has no accounts, no ads and no analytics. The calculator runs entirely on your device, and the settings you enter are never sent anywhere.
            </p>

            <h3>Website</h3>
            <p>
                The website uses Google Analytics to understand how it is used. Google Analytics sets cookies and collects information such as the pages you view, your approximate region, and your device and browser type. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. The settings you enter in the calculator are not collected.
            </p>
            <p>
                The company that hosts the website may also keep standard server logs, which can include your IP address.
            </p>

            <h3>Email</h3>
            <p>
                If you email us, we use your address and message only to reply to you.
            </p>

            <h3>Questions</h3>
            <p>
                For any question about this policy, see the <Link to="/Contact">Contact page</Link>.
            </p>
        </div>

        <Footer />
    </main>
);

export default Privacy;
