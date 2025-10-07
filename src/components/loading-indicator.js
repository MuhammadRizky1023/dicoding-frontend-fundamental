class LoadingIndicator extends HTMLElement {
    connectedCallback() {
    this.innerHTML = 
    `<div class="loading">⏳ Loading...</div>
    `;
    }
    }
    
    
    customElements.define('loading-indicator', LoadingIndicator);
    
    
    export function RelaseLoading() {
    const host = document.getElementById('loading-container');
    if (host) host.innerHTML = '<loading-indicator></loading-indicator>';
    }
    
    
    export function BlockLoading() {
    const host = document.getElementById('loading-container');
    if (host) host.innerHTML = '';
    }