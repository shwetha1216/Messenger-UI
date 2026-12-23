import pp1 from '../Assets/images/pp1.jpg'
import pp2 from '../Assets/images/pp2.jpg'
import pp3 from '../Assets/images/pp3.jpg'
import pp4 from '../Assets/images/pp4.jpg'
import pp5 from '../Assets/images/pp5.jpg'
import pp6 from '../Assets/images/pp6.jpg'
import pp7 from '../Assets/images/pp7.jpg'
import pp8 from '../Assets/images/pp8.jpg'

var pplprofile = [{
  Pimg: pp1,
  Pname: "Jesica Koel",
  Pmsg: "Hey, Joel, I here to help you out please....",
  Ptime: "11:11 AM"
},
{
 Pimg: pp2,
  Pname: "Komeial Bolger",
  Pmsg: "I will send you all documents as soon as....",
  Ptime: "10:30 AM"
},
{
 Pimg: pp3,
  Pname: "Tamaara Suiale",
  Pmsg: "Are you going to business trip next week....",
  Ptime: "9:45 AM"
},
{
 Pimg: pp4,
  Pname: "Sam Nielson",
  Pmsg: "I suggest to start new business soon",
  Ptime: "8:00 AM"
},
{
 Pimg: pp5,
  Pname: "Caroline Nexon",
  Pmsg: "We need to start new research center.",
  Ptime: "6:45 AM"
},
{
 Pimg: pp6,
  Pname: "Patrick Koeler",
  Pmsg: "May be, Let's see",
  Ptime: "Yesterday"
},
{
  Pimg: pp7,
  Pname: "Sara",
  Pmsg: "Yes! Saturday is fine",
  Ptime: "Yesterday"
},
{
  Pimg: pp8,
  Pname: "Kenny",
  Pmsg: "Okay, got it",
  Ptime: "Yesterday"
},
]

function Message() {
  return (
    <div className="main-container">

      <div className="search-bar">
        <input type="text" placeholder="Search..." />
        <i className="fa-solid fa-magnifying-glass" style={{ color: "rgb(111, 111, 111);" }}></i>
      </div>

      <div>
        {
          pplprofile.map(function (item) {
            return (
              <div className="chat">
                <img src={item.Pimg} alt="Img1" />

                <div className="message">
                  <div>
                    <h3>{item.Pname}</h3>
                    <p>{item.Pmsg}</p>
                  </div>

                  <div className="fav-Time">
                    <p>{item.Ptime}</p>
                    <p>★</p>
                  </div>
                </div>
              </div>

            )})}
      </div> 
      

    </div>

  )
}

export default Message