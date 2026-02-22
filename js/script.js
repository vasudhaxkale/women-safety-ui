/**
 * Women Safety Platform - Minimal JavaScript
 * Handles: dropdown toggles, modals, SOS page interactions
 * Does NOT block navigation - all links work normally
 */
(function () {
    'use strict';

    /**
     * Initialize when DOM is ready
     */
    function init() {
        initDropdowns();
        initCommunityModal();
        initSosPage();
        initMapPage();
    }

    /**
     * Notification and Profile dropdown toggles
     */
    function initDropdowns() {
        var notificationBtn = document.getElementById('notificationBtn');
        var notificationDropdown = document.getElementById('notificationDropdown');
        var profileBtn = document.getElementById('profileBtn');
        var profileDropdown = document.getElementById('profileDropdown');

        if (notificationBtn && notificationDropdown) {
            notificationBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                var isOpen = notificationDropdown.classList.toggle('active');
                notificationBtn.setAttribute('aria-expanded', isOpen);
                if (profileDropdown) {
                    profileDropdown.classList.remove('active');
                }
                if (profileBtn) profileBtn.setAttribute('aria-expanded', 'false');
            });
        }

        if (profileBtn && profileDropdown) {
            profileBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                var isOpen = profileDropdown.classList.toggle('active');
                profileBtn.setAttribute('aria-expanded', isOpen);
                if (notificationDropdown) {
                    notificationDropdown.classList.remove('active');
                }
                if (notificationBtn) notificationBtn.setAttribute('aria-expanded', 'false');
            });
        }

        // Close dropdown header close button
        var closeBtns = document.querySelectorAll('.notification-dropdown .close-btn');
        closeBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (notificationDropdown) {
                    notificationDropdown.classList.remove('active');
                }
                if (notificationBtn) {
                    notificationBtn.setAttribute('aria-expanded', 'false');
                }
            });
        });

        // Close on outside click
        document.addEventListener('click', function (e) {
            if (notificationDropdown && notificationBtn && !notificationBtn.contains(e.target) && !notificationDropdown.contains(e.target)) {
                notificationDropdown.classList.remove('active');
                notificationBtn.setAttribute('aria-expanded', 'false');
            }
            if (profileDropdown && profileBtn && !profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('active');
                profileBtn.setAttribute('aria-expanded', 'false');
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                if (notificationDropdown) {
                    notificationDropdown.classList.remove('active');
                    if (notificationBtn) notificationBtn.setAttribute('aria-expanded', 'false');
                }
                if (profileDropdown) {
                    profileDropdown.classList.remove('active');
                    if (profileBtn) profileBtn.setAttribute('aria-expanded', 'false');
                }
            }
        });
    }

    /**
     * Community - Report Incident modal
     */
    function initCommunityModal() {
        var reportBtn = document.getElementById('reportIncidentBtn');
        var reportModal = document.getElementById('reportModal');
        var modalCloseBtn = document.getElementById('modalCloseBtn');
        var formCancelBtn = document.getElementById('formCancelBtn');

        if (!reportBtn || !reportModal) return;

        function openModal() {
            reportModal.classList.add('active');
            reportModal.style.display = 'flex';
        }

        function closeModal() {
            reportModal.classList.remove('active');
            reportModal.style.display = 'none';
        }

        reportBtn.addEventListener('click', openModal);

        var reportBtnEmpty = document.getElementById('reportIncidentBtnEmpty');
        if (reportBtnEmpty && reportModal) {
            reportBtnEmpty.addEventListener('click', openModal);
        }

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeModal);
        }

        if (formCancelBtn) {
            formCancelBtn.addEventListener('click', closeModal);
        }

        reportModal.addEventListener('click', function (e) {
            if (e.target === reportModal) {
                closeModal();
            }
        });

        // Form submit - prevent default, close modal
        var reportForm = document.getElementById('reportForm');
        if (reportForm) {
            reportForm.addEventListener('submit', function (e) {
                e.preventDefault();
                closeModal();
            });
        }

        // File upload area click
        var fileUploadArea = document.getElementById('fileUploadArea');
        var incidentMedia = document.getElementById('incidentMedia');
        if (fileUploadArea && incidentMedia) {
            fileUploadArea.addEventListener('click', function () {
                incidentMedia.click();
            });
        }
    }

    /**
     * SOS Page - Hold to activate (optional enhancement)
     */
    function initSosPage() {
        var sosMainBtn = document.getElementById('sosMainBtn');
        var sosCancelBtn = document.getElementById('sosCancelBtn');

        if (!sosMainBtn) return;

        var holdDuration = 3000;
        var holdStartTime = 0;
        var holdInterval = null;
        var isActivated = false;

        function activateSos() {
            isActivated = true;
            sosMainBtn.classList.add('activated');

            var locationSharing = document.getElementById('locationSharing');
            var confirmationState = document.getElementById('confirmationState');
            var contactsNotified = document.getElementById('sosContactsNotified');

            if (locationSharing) locationSharing.style.display = 'flex';
            if (contactsNotified) contactsNotified.style.display = 'block';
            if (sosCancelBtn) sosCancelBtn.style.display = 'block';

            setTimeout(function () {
                if (locationSharing) locationSharing.style.display = 'none';
                if (confirmationState) confirmationState.style.display = 'block';
            }, 2000);
        }

        function resetSos() {
            isActivated = false;
            sosMainBtn.classList.remove('activated', 'active');
            if (holdInterval) clearInterval(holdInterval);

            var locationSharing = document.getElementById('locationSharing');
            var confirmationState = document.getElementById('confirmationState');
            var contactsNotified = document.getElementById('sosContactsNotified');

            if (locationSharing) locationSharing.style.display = 'none';
            if (confirmationState) confirmationState.style.display = 'none';
            if (contactsNotified) contactsNotified.style.display = 'none';
            if (sosCancelBtn) sosCancelBtn.style.display = 'none';
        }

        function startHold(e) {
            e.preventDefault();
            if (isActivated) return;
            holdStartTime = Date.now();
            sosMainBtn.classList.add('active');

            holdInterval = setInterval(function () {
                var elapsed = Date.now() - holdStartTime;
                if (elapsed >= holdDuration) {
                    clearInterval(holdInterval);
                    activateSos();
                }
            }, 50);
        }

        function cancelHold() {
            if (isActivated) return;
            sosMainBtn.classList.remove('active');
            clearInterval(holdInterval);
            holdInterval = null;
        }

        sosMainBtn.addEventListener('mousedown', startHold);
        sosMainBtn.addEventListener('touchstart', function (e) {
            e.preventDefault();
            startHold(e);
        }, { passive: false });
        document.addEventListener('mouseup', cancelHold);
        document.addEventListener('touchend', cancelHold);

        if (sosCancelBtn) {
            sosCancelBtn.addEventListener('click', resetSos);
        }
    }

    /**
     * Map Page - Find Route loading state and route animation
     */
    function initMapPage() {
        var findRouteBtn = document.getElementById('findRouteMainBtn');
        var mapLoading = document.getElementById('mapLoading');
        var mapPlaceholder = document.getElementById('mapPlaceholder');
        var routePath = document.getElementById('routePath');
        var routeDetails = document.getElementById('routeDetails');

        if (!findRouteBtn || !mapLoading) return;

        findRouteBtn.addEventListener('click', function () {
            var from = document.getElementById('currentLocation');
            var to = document.getElementById('destination');
            if (from && to && (!from.value || !to.value)) {
                from.value = from.value || 'Current Location';
                to.value = to.value || 'Downtown Plaza';
            }

            findRouteBtn.disabled = true;
            mapPlaceholder.classList.add('hidden');
            mapLoading.classList.add('active');
            mapLoading.setAttribute('aria-busy', 'true');

            setTimeout(function () {
                mapLoading.classList.remove('active');
                mapLoading.setAttribute('aria-busy', 'false');
                if (mapPlaceholder) mapPlaceholder.classList.remove('hidden');
                if (routePath) routePath.classList.add('active');
                if (routeDetails) {
                    routeDetails.style.display = 'flex';
                }
                findRouteBtn.disabled = false;
            }, 2200);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
