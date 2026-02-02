(function () {
    "use strict";

    XF.onDelegated(document, 'click', '.js-expandLink', function (e) {
        const container = this.closest('.js-expandWatch');
        if (!container) {
            return;
        }

        const linkEl = container.querySelector('.js-expandLink a');
        const isExpanded = container.classList.contains('is-expanded');

        if (isExpanded) {
            e.preventDefault();
            e.stopImmediatePropagation();

            XF.Transition.removeClassTransitioned(
                container,
                'is-expanded',
                () => {
                    XF.layoutChange();

                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            const rect = container.getBoundingClientRect();
                            const scrollTop =
                                window.pageYOffset || document.documentElement.scrollTop;

                            const containerCenter =
                                rect.top + scrollTop + rect.height / 2;

                            const targetScrollY =
                                containerCenter - window.innerHeight / 2;

                            window.scrollTo({
                                top: Math.max(0, targetScrollY),
                                behavior: 'smooth'
                            });
                        });
                    });
                }
            );

            if (linkEl) {
                linkEl.textContent = XF.phrase('click_to_expand');
            }
        } else {
            XF.Transition.addClassTransitioned(
                container,
                'is-expanded',
                XF.layoutChange
            );

            if (linkEl) {
                linkEl.textContent = XF.phrase('click_to_collapse');
            }
        }
    });
})();