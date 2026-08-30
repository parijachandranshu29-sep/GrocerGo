-- Real product photography (Pexels, free-to-use stock photos), not icon-style illustrations.
-- Works on H2 (default, zero-install) and PostgreSQL alike.

INSERT INTO product (id, name, category, price, image_url, unit_label, in_stock) VALUES
(1, 'Fresh Red Apples', 'Fruits', 180, 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=600', '1 kg', true),
(2, 'Ripe Yellow Bananas', 'Fruits', 60, 'https://images.pexels.com/photos/2875814/pexels-photo-2875814.jpeg?auto=compress&cs=tinysrgb&w=600', '1 dozen', true),
(3, 'Juicy Oranges', 'Fruits', 120, 'https://images.pexels.com/photos/3021368/pexels-photo-3021368.jpeg?auto=compress&cs=tinysrgb&w=600', '1 kg', true),
(4, 'Hass Avocados', 'Fruits', 220, 'https://images.pexels.com/photos/849683/pexels-photo-849683.jpeg?auto=compress&cs=tinysrgb&w=600', '4 pieces', true),
(5, 'Farm Fresh Tomatoes', 'Vegetables', 45, 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=600', '1 kg', true),
(6, 'Organic Carrots', 'Vegetables', 55, 'https://images.pexels.com/photos/10487659/pexels-photo-10487659.jpeg?auto=compress&cs=tinysrgb&w=600', '1 kg', true),
(7, 'Farm Fresh Milk', 'Dairy', 65, 'https://images.pexels.com/photos/5946720/pexels-photo-5946720.jpeg?auto=compress&cs=tinysrgb&w=600', '1 litre', true),
(8, 'Aged Parmesan Cheese', 'Dairy', 340, 'https://images.pexels.com/photos/18823977/pexels-photo-18823977.jpeg?auto=compress&cs=tinysrgb&w=600', '250 g', true),
(9, 'Farm Brown Eggs', 'Dairy', 90, 'https://images.pexels.com/photos/8556246/pexels-photo-8556246.jpeg?auto=compress&cs=tinysrgb&w=600', '12 pieces', true),
(10, 'Artisan Bread Loaf', 'Bakery', 85, 'https://images.pexels.com/photos/7541727/pexels-photo-7541727.jpeg?auto=compress&cs=tinysrgb&w=600', '1 loaf', true);
