import * as React from 'react';

export function Sidebar() {
    return (
        <aside id="sidebar">
        <img id="company-logo" src="./assets/company-logo.svg" alt="Construction Company Logo" />
        <ul id="nav-buttons">
            <li id="projects-nav-btn">
                <span className="material-icons-round">
                    apartment</span>
                    Projects</li>
            <li id="process-nav-btn">
                <span className="material-icons-round">
                    description</span>
                    Process</li>
            <li id="people-nav-btn">
                <span className="material-icons-round">
                    people</span>
                    People</li>
        </ul>
    </aside>
    )
}