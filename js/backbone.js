  // Product Model
  var Product = Backbone.Model.extend({
    defaults: {
        name: '',
        price: 0,
        image: ''
    }
});

// Product Collection
var ProductCollection = Backbone.Collection.extend({
    model: Product
});

// Client Model
var Client = Backbone.Model.extend({
    defaults: {
        name: '',
        card: '',
        address: ''
    }
});

// Client Collection
var ClientCollection = Backbone.Collection.extend({
    model: Client
});

// Product View
var ProductView = Backbone.View.extend({
    tagName: 'div',
    template: _.template($('#product-template').html()),
    
    events: {
        'click .btn-delete': 'deleteProduct',
        'click .btn-edit': 'editProduct'
    },
    
    render: function() {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
    },
    
    deleteProduct: function() {
        if(confirm('Are you sure you want to delete this car?')) {
            this.model.collection.remove(this.model);
            this.remove();
        }
    },
    
    editProduct: function() {
        $('#product-name').val(this.model.get('name'));
        $('#product-price').val(this.model.get('price'));
        $('#product-image').val(this.model.get('image'));
        $('#form-title').text('Edit Car');
        $('#submit-btn').text('Update Product');
        $('#cancel-edit').show();
        
        $('#product-form').data('editId', this.model.cid);
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Client View
var ClientView = Backbone.View.extend({
    tagName: 'div',
    template: _.template($('#client-template').html()),
    
    render: function() {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
    }
});

// Products List View
var ProductsListView = Backbone.View.extend({
    el: '#products-list',
    
    initialize: function() {
        this.collection.on('add', this.renderProduct, this);
        this.collection.on('reset', this.render, this);
    },
    
    render: function() {
        this.$el.empty();
        this.collection.each(function(product) {
            this.renderProduct(product);
        }, this);
        return this;
    },
    
    renderProduct: function(product) {
        var productView = new ProductView({ model: product });
        this.$el.append(productView.render().el);
    }
});

// Clients List View
var ClientsListView = Backbone.View.extend({
    el: '#clients-list',
    
    initialize: function() {
        this.collection.on('add', this.renderClient, this);
        this.collection.on('reset', this.render, this);
    },
    
    render: function() {
        this.$el.empty();
        if(this.collection.length === 0) {
            this.$el.html('<p style="color: #999; text-align: center; padding: 20px;">No clients yet. Add your first client above!</p>');
        } else {
            this.collection.each(function(client) {
                this.renderClient(client);
            }, this);
        }
        return this;
    },
    
    renderClient: function(client) {
        var clientView = new ClientView({ model: client });
        this.$el.append(clientView.render().el);
    }
});

// Initialize Collections
var products = new ProductCollection();
var clients = new ClientCollection();

// Initialize Views
var productsListView = new ProductsListView({ collection: products });
var clientsListView = new ClientsListView({ collection: clients });

// Add sample data
products.add([
    { name: 'Lancer', price: 80000, image: 'img/original.jpg' },
    { name: 'Cooler Lancer', price: 103500, image: 'img/car ver.jpg' },
    { name: 'Subaru Impreza WRX STi', price: 111100, image: 'img/20220311140253_1.jpg' }
]);

clients.add([
    { name: 'Smith John', card: '**** **** **** 1234', address: '123 Main St, New York, NY 10001' },
    { name: 'Carlotta Montelli', card: '**** **** **** 5678', address: 'Ragunna, Rinascita' }
]);

// Product Form Handler
$('#product-form').on('submit', function(e) {
    e.preventDefault();
    
    var editId = $(this).data('editId');
    var name = $('#product-name').val();
    var price = parseFloat($('#product-price').val());
    var image = $('#product-image').val();
    
    if(editId) {
        var product = products.get(editId);
        product.set({
            name: name,
            price: price,
            image: image
        });
        productsListView.render();
        
        $('#form-title').text('Add New Car');
        $('#submit-btn').text('Add Product');
        $('#cancel-edit').hide();
        $(this).removeData('editId');
    } else {
        products.add({
            name: name,
            price: price,
            image: image
        });
    }
    
    this.reset();
});

// Cancel Edit Handler
$('#cancel-edit').on('click', function() {
    $('#product-form')[0].reset();
    $('#product-form').removeData('editId');
    $('#form-title').text('Add New Car');
    $('#submit-btn').text('Add Product');
    $(this).hide();
});

// Client Form Handler
$('#client-form').on('submit', function(e) {
    e.preventDefault();
    
    clients.add({
        name: $('#client-name').val(),
        card: $('#client-card').val(),
        address: $('#client-address').val()
    });
    
    this.reset();
});
// Convert uploaded file to Base64 and store inside hidden input
$('#product-file-upload').on('change', function(event) {
let file = event.target.files[0];
if (!file) return;

let reader = new FileReader();
reader.onload = function(e) {
$('#product-image').val(e.target.result); // set Base64 string
};
reader.readAsDataURL(file); // convert to Base64
});
