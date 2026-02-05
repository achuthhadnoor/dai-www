import SubpageLayout from "@/components/SubpageLayout";

export default function TermsPage() {
    return (
        <SubpageLayout
            title="Terms of Use"
            subtitle="Last updated: February 6, 2026"
        >
            <p className="mb-8 font-bold text-foreground">
                PLEASE READ THIS END-USER LICENSE AGREEMENT ("AGREEMENT") CAREFULLY BEFORE USING DAI ("APP"). BY USING THE APP, YOU ARE AGREEING TO BE BOUND BY THE TERMS OF THIS AGREEMENT. IF YOU DO NOT AGREE TO THE TERMS OF THIS AGREEMENT, DO NOT USE THE APP AND PROMPTLY DELETE IT FROM YOUR DEVICE.
            </p>

            <h2>License Grant</h2>
            <p>
                Subject to the terms and conditions of this Agreement, Dai, LLC grants you a limited, non-exclusive, non-transferable license to use the App on a designated number of Mac computers for personal or commercial use.
            </p>

            <h2>Purchase and Activation</h2>
            <p>
                <strong>Direct Purchase - License Key:</strong> If you purchase the App directly from Dai, LLC or an authorized reseller, you must obtain a valid license key. The license key is unique to you and must not be shared or resold.
            </p>
            <p>
                <strong>Mac App Store Purchase - Subscription:</strong> If you purchase the App through the Mac App Store, you must subscribe using the in-app purchase options. No separate license key is required. Your subscription is managed through your Apple ID and is subject to Apple's Terms of Service.
            </p>
            <p>
                <strong>Acceptance:</strong> By purchasing the license key or subscribing through the Mac App Store and using the App, you acknowledge that you have read, understood, and agreed to be bound by the terms and conditions of this EULA.
            </p>

            <h2>Ownership</h2>
            <p>
                The Licensor retains all right, title, and interest in and to the App, including all intellectual property rights. This Agreement does not convey to you any ownership rights or interest in the App, except for the limited license granted herein.
            </p>

            <h2>Updates</h2>
            <p>
                <strong>Direct Purchase:</strong> During the one-year period following your purchase of the license key, you are entitled to receive free updates to the App. Dai, LLC reserves the right to charge for additional features beyond the one-year period.
            </p>
            <p>
                <strong>Mac App Store Purchase:</strong> If you purchased the App through the Mac App Store, you receive updates as long as your subscription is active. Updates are delivered through the Mac App Store's automatic update system.
            </p>

            <h2>Use Restrictions</h2>
            <p>
                <strong>Device Use - Direct Purchase:</strong> The license key and the App may only be used on the designated number of computers at a time. However, you are permitted to move the license key to a different computer, provided that you deactivate the App on the original computer before activating it on the new computer.
            </p>
            <p>
                <strong>Device Use - Mac App Store Purchase:</strong> If you purchased the App through the Mac App Store, the same subscription can be used on multiple devices belonging to the same iCloud account, subject to Apple's Family Sharing policies and device limitations.
            </p>
            <p>
                <strong>Prohibited Actions:</strong> You shall not:
            </p>
            <ul>
                <li>Reverse engineer, decompile, or disassemble the App, except and only to the extent expressly permitted by applicable law.</li>
                <li>Modify, adapt, or create derivative works of the App.</li>
                <li>Remove, alter, or obscure any copyright, trademark, or other proprietary notices contained in the App.</li>
                <li>Use the App in any manner that violates applicable laws or regulations.</li>
                <li>Share, distribute, resell, sublicense, or transfer the license key or the App to any third party.</li>
            </ul>

            <h2>Warranty Disclaimer</h2>
            <p>
                THE APP IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND, WHETHER EXPRESS OR IMPLIED. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, DAI, LLC DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL DAI, LLC BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE APP, EVEN IF DAI, LLC HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
            </p>

            <h2>Termination</h2>
            <p>
                This Agreement is effective until terminated. Your rights under this Agreement will terminate automatically without notice if you fail to comply with any term or condition of this Agreement. Upon termination, you shall cease all use of the App and destroy all copies of the App in your possession or control.
            </p>

            <h2>Governing Law</h2>
            <p>
                This Agreement shall be governed by and construed in accordance with the laws of the United States. Any disputes arising out of or in connection with this Agreement shall be subject to the exclusive jurisdiction of the courts of the United States.
            </p>

            <h2>Entire Agreement</h2>
            <p>
                This Agreement constitutes the entire agreement between you and Dai, LLC with respect to the subject matter hereof and supersedes all prior or contemporaneous understandings or agreements, whether written or oral.
            </p>

            <h2>Contact Information</h2>
            <p>
                If you have any questions or concerns regarding this Agreement, please contact us at <a href="mailto:legal@dai.app">legal@dai.app</a>.
            </p>

            <div className="mt-16 pt-8 border-t border-border">
                <p className="text-sm text-foreground/40">
                    Licensor: Achuth hadnoor
                </p>
            </div>
        </SubpageLayout>
    );
}
