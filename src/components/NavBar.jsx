

import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

const NavBar = ({
  onSearch,
  onCategoryChange,
  onSortChange,
  onHome
}) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container fluid>
        <Navbar.Brand onClick={onHome} style={{ cursor: "pointer" }}>
         Shopping Cart
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="me-auto">

            {/* Category Filter */}
            <Form.Select
              className="me-2"
              onChange={(e) =>
                onCategoryChange(e.target.value)
              }
            >
              <option value="All">
                All Categories
              </option>
              <option value="Fashion">
                Fashion
              </option>
              <option value="Electronics">
                Electronics
              </option>
              <option value="Sports">
                Sports
              </option>
              <option value="Toys">
                Toys
              </option> 
                <option value="Home Decor"> 
                Home Decor
              </option> 
            </Form.Select>

            {/* Sorting */}
            <Form.Select
              onChange={(e) =>
                onSortChange(e.target.value)
              }
            >
              <option value="">
                Sort By
              </option>
              <option value="priceLow">
                Price Low → High
              </option>
              <option value="priceHigh">
                Price High → Low
              </option>
              <option value="rating">
                Rating
              </option>
            </Form.Select>
          </Nav>

          {/* Search */}
          <Form.Control
            type="search"
            placeholder="Search Products"
            style={{ width: "250px" }}
            onChange={(e) =>
              onSearch(e.target.value)
            }
          />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;

