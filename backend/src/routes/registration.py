from flask import Blueprint, jsonify, request
from src.models.registration import Registration, db
import json

registration_bp = Blueprint('registration', __name__)

@registration_bp.route('/registrations', methods=['POST'])
def create_registration():
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['full_name', 'email', 'phone', 'user_type']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Create registration
        registration = Registration(
            full_name=data['full_name'],
            email=data['email'],
            phone=data['phone'],
            province=data.get('province'),
            user_type=data['user_type'],
            package_id=data.get('package_id'),
            package_name=data.get('package_name'),
            message=data.get('message'),
            newsletter_opt_in=data.get('newsletter_opt_in', False),
            terms_accepted=data.get('terms_accepted', True)
        )
        
        # Set interests
        if data.get('interests'):
            registration.set_interests(data['interests'])
        
        db.session.add(registration)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Đăng ký thành công!',
            'data': registration.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@registration_bp.route('/registrations', methods=['GET'])
def get_registrations():
    try:
        # Pagination
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        user_type = request.args.get('user_type')
        
        query = Registration.query
        
        # Filter by user type
        if user_type:
            query = query.filter(Registration.user_type == user_type)
        
        # Order by created_at desc
        query = query.order_by(Registration.created_at.desc())
        
        # Paginate
        registrations = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'success': True,
            'data': [reg.to_dict() for reg in registrations.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': registrations.total,
                'pages': registrations.pages
            }
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@registration_bp.route('/registrations/<int:reg_id>', methods=['DELETE'])
def delete_registration(reg_id):
    try:
        registration = Registration.query.get_or_404(reg_id)
        db.session.delete(registration)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Đã xóa đăng ký thành công'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@registration_bp.route('/registrations/stats', methods=['GET'])
def get_registration_stats():
    try:
        total = Registration.query.count()
        by_user_type = db.session.query(
            Registration.user_type,
            db.func.count(Registration.id)
        ).group_by(Registration.user_type).all()
        
        stats = {
            'total': total,
            'by_user_type': {user_type: count for user_type, count in by_user_type}
        }
        
        return jsonify({
            'success': True,
            'data': stats
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
