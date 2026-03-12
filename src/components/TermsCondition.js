import React, { useEffect, useState  } from "react";
import { Link,useParams } from "react-router-dom"; 
import Header from "./Front/Header";
import Footer from "./Front/Footer";   

const TermsCondition = () => {
   
  return (
    <>
       <Header  />
       <section className="py-xl-5 py-3">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <nav 
            aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="index.html">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Terms condtion</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section> 
   <section className="terms-condition section-padding pt-0">
      <div className="container">
        <div className="row">
          <div className="col-12">
              
              <h3>Introduction</h3>
              <p className="mb-3">Welcome to shreevarma.online. By using the services of the website, you are agreeing to all the T&Cs listed below. Shreevarma.online reserves the right to update or modify these terms and conditions at any time without prior notice. The conditions are applicable on your visit to the website shreevarma.online or use of any service or purchase of any product from shreevarma.online; hence you are advised to read this agreement carefully. Shreevarma.online solely reserves the right to accept, reject and remove users from registrations on the website & related web assets without stating any reason thereof. We will not be liable if for any reason this website is unavailable at any time or for any period. We reserve the right to restrict access to some parts or this entire website. </p>
               <h3>License & site access</h3>
              <p className="mb-3">Shreevarma.onlinedoes not permit copying or downloading of any kind of content (text, graphics, clip arts, icons, images, audio clips, videos or software) and these are solely owned by Shreevarma. Any unauthorized use of the content of the website by you shall cease the permission granted to you by shreevarma.online& result in appropriate action. Uploading, posting, or transmitting any material that contains software viruses or any other computer code, files or programs designed to interrupt, destroy or limit the functionality of any computer software or hardware or telecommunications equipment will not be accepted and will be subjected to appropriate action. Shreevarma.onlineand related web assets on third parties may include links to third party websites that are controlled and maintained by others. Any link to other websites or any other destination on the internet or mobile is not an endorsement of such websites or destination and shreevarma.onlineor its properties are not liable for the content or availability of any such sites. Unauthorized use of shreevarma.onlinemay give rise to a claim for damages and/or regarded as a criminal offense resulting in appropriate legal action. </p>
              <h3>3. Use of Our Service</h3>
              <p className="mb-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sed consequat tellus, non placerat tortor. Donec tempus nisl risus, nec auctor mauris pharetra ac. Nunc pulvinar velit in ipsum hendrerit facilisis. Vivamus vitae dolor nec mi venenatis congue. Mauris vel tellus quis massa iaculis sodales quis sit amet ipsum. Donec in odio egestas, rutrum ligula porttitor, malesuada ligula. </p>
              <h3>Account</h3>
              <p className="mb-3">On registering with shreevarma.onlinedirectly or through any authorized third parties as engaged by Shreevarma, you become a registered member of shreevarma.onlineand hold an account on the website which represents that you are of legal age to form a binding contract and are not a person barred from receiving services under the laws as applicable in India. You are solely responsible for maintaining the confidentiality of the account and the password. If you have supplied us with your correct email id then you will receive your order details via email. You solely own the rights of the account. Shreevarma.onlinewill not be responsible for any misuse of account. Any account activity found violating the polices of shreevarma.onlinewill stand cancelled and may result in termination of your account/ membership.

</p>
              <h3>Trademarks & logos</h3>
              <p className="mb-3">On registering with shreevarma.online the trademarks, logos and service marks displayed on shreevarma.online are registered trademarks of Shreevarma, its affiliates and other respective third parties. Nothing contained on shreevarma.online should be construed as granting any license or right to use any trademarks without the prior written permission of the website owner.

 </p>
          <h3>Membership eligiility</h3>
              <p className="mb-3">Persons who cannot enter into legally binding contracts in accordance with the provisions of the Indian contract act, 1872 including un-discharged insolvents etc. Are not entitled to use shreevarma.online. Persons under the age of 18 years but above 13 years of age (“minors”) may use this site only under the supervision of a parent or legal guardian who agrees to be bound by these terms and conditions. If the minor’s age is below that of 18 years, only the minor’s parents or legal guardians can transact on behalf of such minors, provided that their parents/ guardians are registered users. Minors are prohibited from purchasing any goods. The site is freely accessible to the end user, however; the end user will have to register with shreevarma.onlineand create their individual registration account prior to any purchase of products. All registration information must be correct, complete and promptly updated by the end user.



 </p>
   <h3>Governing laws</h3>
              <p className="mb-3">Use of shreevarma.onlineshall in all respects be governed by the laws of Chennai, India, regardless of the laws that might be applicable under principles of conflicts of law. These terms shall be governed by and constructed in accordance with the laws of India without reference to conflict of laws. Disputes arising in relation hereto shall be subject to the exclusive jurisdiction of the courts at Chennai.
 </p>
 <h3>Indemnity</h3>
              <p className="mb-3">Shreevarma.online, its officers, directors, shareholders, parents, subsidiaries, affiliates, employees, or joint venture partner are not liable to you for any incidental, indirect, consequential, special, punitive, or exemplary damages and/or costs of any kind, arising from your use of this website or your breach of these terms. </p>
              <h3>Liitation of liability</h3>
              <p className="mb-3">Shreevarma.onlinewill not be liable in any way for loss, damage, costs or expenses (including loss of profit) arising directly or indirectly from any failure or delay in performing any obligation under this contract by reason of any event or circumstance outside the reasonable control of shreevarma.online, including (but not limited to), any strikes, industrial action, failure of power supplies or equipment, government action or act of god. This limitation of liability section shall prevail over any conflicting or inconsistent provision contained in any of the documents comprising this agreement. We suggest you take precautions to ensure that whatever you select for your use is free of such items as viruses, worms, Trojan horses and other items of destructive nature. While availing any of the payment method/s offered by shreevarma.online, shreevarma.onlineis not responsible or takes no liability of any kind in respect to any loss or damage arising directly or indirectly to you out of the decline due to:  </p>
              <ul>
                <li className="mb-3"> <i className="fa-regular fa-circle-check"></i> Lack of authorization for any transaction/s, or</li>
                <li className="mb-3"> <i className="fa-regular fa-circle-check"></i> Exceeding the preset limit mutually agreed by you and between your "bank/s" and/or service provider/s, or</li>
                <li className="mb-3"> <i className="fa-regular fa-circle-check"></i> Any payment issues arising out of the transaction, or</li>
                <li className="mb-3"> <i className="fa-regular fa-circle-check"></i> Decline of transaction for any other reason/s.</li>
              </ul>
              <h3>International shipping</h3>
              <p className="mb-3">International shipping is currently available to Australia, Canada, France, Malaysia, Singapore, Srilanka, United Kingdom and United Arab Emirates. Returns are not accepted for international shipping. There is no cash on delivery and the mode of payment is either through PayPal or through Visa/MasterCard credit card only. No debit cards are accepted. In case of any customs charge, it is to be borne by the customer only as shreevarma.onlinedoes not bear any responsibility. Customs charges vary according to the respective country's policies. </p>
          </div>
        </div>
      </div>
   </section>



       <Footer/>
    </>
  );
};

export default TermsCondition;
