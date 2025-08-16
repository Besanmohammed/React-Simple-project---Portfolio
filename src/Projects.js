import Card from 'react-bootstrap/Card';
import Menupic from './Menu click.png';
import Oninestore from './Online-store.png';
import Ecommerce from './E-commerce.png'

function Projects() {
  return (
    <div className='containe-projects' id='project'>
        <h1 className="title">My <span style={{color:"rgb(42, 41, 41)"}}>Projects</span></h1>
    <div className='cards'>
        <Card className='itemCard'>
        <Card.Img
          variant="top"
          src={Menupic}
          style={{ width: '100%', height: '180px'}}
          className="menu-card-img"
        />
        <Card.Body>
          <Card.Title className='cardTitle'>MenuClick</Card.Title>
          <Card.Text>
            This card has supporting text below as a natural lead-in to
            additional content.
          </Card.Text>
        </Card.Body>
      </Card>

      <Card className='itemCard'>
        <Card.Img
          variant="top"
          src={Ecommerce}
          style={{ width: '100%', height: '180px'}}
          className="menu-card-img"
        />
        <Card.Body>
          <Card.Title className='cardTitle'>E-commerce</Card.Title>
          <Card.Text>
            This is a wider card with supporting text below as a natural lead-in
            to additional content. 
          </Card.Text>
        </Card.Body>
      </Card>
      <Card className='itemCard'>
        <Card.Img
          variant="top"
          src={Oninestore}
          style={{ width: '100%', height: '180px'}}
          className="menu-card-img"
        />
        <Card.Body>
          <Card.Title className='cardTitle'>Online store</Card.Title>
          <Card.Text>
            This is a wider card with supporting text below as a natural lead-in
            to additional content. 
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
    </div>
  );
}

export default Projects;

