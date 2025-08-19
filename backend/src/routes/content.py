import os
import json
from datetime import datetime
from flask import Blueprint, request, jsonify, session
from functools import wraps

content_bp = Blueprint('content', __name__)

# Path to content data file
CONTENT_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'content.json')

# Simple admin credentials (in production, use proper authentication)
ADMIN_USERNAME = 'admin'
ADMIN_PASSWORD = 'farms2tables2024'

def require_auth(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not session.get('authenticated'):
            return jsonify({'error': 'Authentication required'}), 401
        return f(*args, **kwargs)
    return decorated_function

def load_content():
    """Load content from JSON file"""
    try:
        with open(CONTENT_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return {}
    except json.JSONDecodeError:
        return {}

def save_content(content):
    """Save content to JSON file"""
    try:
        os.makedirs(os.path.dirname(CONTENT_FILE), exist_ok=True)
        with open(CONTENT_FILE, 'w', encoding='utf-8') as f:
            json.dump(content, f, ensure_ascii=False, indent=2)
        return True
    except Exception as e:
        print(f"Error saving content: {e}")
        return False

@content_bp.route('/auth/login', methods=['POST'])
def login():
    """Admin login"""
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    if username == ADMIN_USERNAME and password == ADMIN_PASSWORD:
        session['authenticated'] = True
        return jsonify({'success': True, 'message': 'Login successful'})
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

@content_bp.route('/auth/logout', methods=['POST'])
def logout():
    """Admin logout"""
    session.pop('authenticated', None)
    return jsonify({'success': True, 'message': 'Logout successful'})

@content_bp.route('/auth/check', methods=['GET'])
def check_auth():
    """Check authentication status"""
    return jsonify({'authenticated': session.get('authenticated', False)})

@content_bp.route('/auth/change-password', methods=['POST'])
@require_auth
def change_password():
    """Change admin password"""
    global ADMIN_PASSWORD
    
    try:
        data = request.get_json()
        current_password = data.get('currentPassword')
        new_password = data.get('newPassword')
        
        if not current_password or not new_password:
            return jsonify({'error': 'Thiếu thông tin mật khẩu'}), 400
        
        # Verify current password
        if current_password != ADMIN_PASSWORD:
            return jsonify({'error': 'Mật khẩu hiện tại không đúng'}), 401
        
        # Update password in environment/config
        # Note: In production, this should update a secure database
        ADMIN_PASSWORD = new_password
        
        # Update the credentials file if it exists
        credentials_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'admin_credentials.json')
        try:
            credentials_data = {
                'username': ADMIN_USERNAME,
                'password': new_password,
                'updated_at': datetime.now().isoformat()
            }
            os.makedirs(os.path.dirname(credentials_file), exist_ok=True)
            with open(credentials_file, 'w', encoding='utf-8') as f:
                json.dump(credentials_data, f, ensure_ascii=False, indent=2)
        except Exception as e:
            print(f"Warning: Could not save credentials to file: {e}")
        
        return jsonify({'success': True, 'message': 'Đổi mật khẩu thành công'})
        
    except Exception as e:
        print(f"Error changing password: {e}")
        return jsonify({'error': 'Có lỗi xảy ra khi đổi mật khẩu'}), 500

@content_bp.route('/content', methods=['GET'])
@require_auth
def get_content():
    """Get all content"""
    content = load_content()
    return jsonify(content)

@content_bp.route('/content', methods=['PUT'])
@require_auth
def update_content():
    """Update all content"""
    try:
        data = request.get_json()
        if save_content(data):
            return jsonify({'success': True, 'message': 'Content updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@content_bp.route('/content/hero', methods=['GET'])
@require_auth
def get_hero():
    """Get hero section content"""
    content = load_content()
    return jsonify(content.get('hero', {}))

@content_bp.route('/content/hero', methods=['PUT'])
@require_auth
def update_hero():
    """Update hero section content"""
    try:
        data = request.get_json()
        content = load_content()
        content['hero'] = data
        if save_content(content):
            return jsonify({'success': True, 'message': 'Hero section updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@content_bp.route('/content/packages', methods=['GET'])
@require_auth
def get_packages():
    """Get packages content"""
    content = load_content()
    return jsonify(content.get('packages', {}))

@content_bp.route('/content/packages', methods=['PUT'])
@require_auth
def update_packages():
    """Update packages content"""
    try:
        data = request.get_json()
        content = load_content()
        content['packages'] = data
        if save_content(content):
            return jsonify({'success': True, 'message': 'Packages updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@content_bp.route('/content/features', methods=['GET'])
@require_auth
def get_features():
    """Get features content"""
    content = load_content()
    return jsonify(content.get('features', []))

@content_bp.route('/content/features', methods=['PUT'])
@require_auth
def update_features():
    """Update features content"""
    try:
        data = request.get_json()
        content = load_content()
        content['features'] = data
        if save_content(content):
            return jsonify({'success': True, 'message': 'Features updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@content_bp.route('/content/testimonials', methods=['GET'])
@require_auth
def get_testimonials():
    """Get testimonials content"""
    content = load_content()
    return jsonify(content.get('testimonials', []))

@content_bp.route('/content/testimonials', methods=['PUT'])
@require_auth
def update_testimonials():
    """Update testimonials content"""
    try:
        data = request.get_json()
        content = load_content()
        content['testimonials'] = data
        if save_content(content):
            return jsonify({'success': True, 'message': 'Testimonials updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@content_bp.route('/content/stats', methods=['GET'])
@require_auth
def get_stats():
    """Get stats content"""
    content = load_content()
    return jsonify(content.get('stats', []))

@content_bp.route('/content/stats', methods=['PUT'])
@require_auth
def update_stats():
    """Update stats content"""
    try:
        data = request.get_json()
        content = load_content()
        content['stats'] = data
        if save_content(content):
            return jsonify({'success': True, 'message': 'Stats updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@content_bp.route('/content/contact', methods=['GET'])
@require_auth
def get_contact():
    """Get contact content"""
    content = load_content()
    return jsonify(content.get('contact', {}))

@content_bp.route('/content/contact', methods=['PUT'])
@require_auth
def update_contact():
    """Update contact content"""
    try:
        data = request.get_json()
        content = load_content()
        content['contact'] = data
        if save_content(content):
            return jsonify({'success': True, 'message': 'Contact info updated successfully'})
        else:
            return jsonify({'error': 'Failed to save content'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 400

# Public endpoint to get content for the landing page (no auth required)
@content_bp.route('/public/content', methods=['GET'])
def get_public_content():
    """Get content for public landing page"""
    content = load_content()
    return jsonify(content)



@content_bp.route('/public/submit-registration', methods=['POST'])
def submit_registration():
    """Handle crowdfunding registration form submission"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'email', 'phone', 'userType', 'package']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Load existing submissions
        submissions_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'submissions.json')
        try:
            with open(submissions_file, 'r', encoding='utf-8') as f:
                submissions = json.load(f)
        except FileNotFoundError:
            submissions = []
        
        # Add timestamp and ID
        import datetime
        submission = {
            'id': len(submissions) + 1,
            'timestamp': datetime.datetime.now().isoformat(),
            'name': data.get('name'),
            'email': data.get('email'),
            'phone': data.get('phone'),
            'city': data.get('city', ''),
            'userType': data.get('userType'),
            'package': data.get('package'),
            'interests': data.get('interests', []),
            'message': data.get('message', ''),
            'newsletter': data.get('newsletter', False),
            'terms': data.get('terms', False)
        }
        
        submissions.append(submission)
        
        # Save submissions
        os.makedirs(os.path.dirname(submissions_file), exist_ok=True)
        with open(submissions_file, 'w', encoding='utf-8') as f:
            json.dump(submissions, f, ensure_ascii=False, indent=2)
        
        return jsonify({
            'success': True,
            'message': 'Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.',
            'submissionId': submission['id']
        })
        
    except Exception as e:
        print(f"Error processing registration: {e}")
        return jsonify({'error': 'Có lỗi xảy ra khi xử lý đăng ký. Vui lòng thử lại.'}), 500

@content_bp.route('/submissions', methods=['GET'])
@require_auth
def get_submissions():
    """Get all form submissions (admin only)"""
    try:
        submissions_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'submissions.json')
        with open(submissions_file, 'r', encoding='utf-8') as f:
            submissions = json.load(f)
        return jsonify(submissions)
    except FileNotFoundError:
        return jsonify([])
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# Payment Settings Management
@content_bp.route('/payment-settings', methods=['GET'])
@require_auth
def get_payment_settings():
    """Get payment settings (admin only)"""
    try:
        payment_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'payment_settings.json')
        with open(payment_file, 'r', encoding='utf-8') as f:
            settings = json.load(f)
        return jsonify(settings)
    except FileNotFoundError:
        # Return default settings if file doesn't exist
        default_settings = {
            "bank_account": {
                "bank_name": "Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)",
                "account_number": "1234567890",
                "account_holder": "CONG TY TNHH FARMS 2 TABLES",
                "branch": "Chi nhánh TP. Hồ Chí Minh"
            },
            "momo": {
                "phone": "0901234567",
                "name": "Farms 2 Tables"
            },
            "zalopay": {
                "phone": "0901234567", 
                "name": "Farms 2 Tables"
            },
            "payment_content_template": "Ung ho nen tang F2T goi {package_name} {phone}",
            "qr_settings": {
                "enabled": True,
                "bank_qr_template": "https://img.vietqr.io/image/{bank_code}-{account_number}-{template}.jpg?amount={amount}&addInfo={content}&accountName={account_holder}",
                "bank_code": "970436"
            }
        }
        return jsonify(default_settings)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@content_bp.route('/payment-settings', methods=['PUT'])
@require_auth
def update_payment_settings():
    """Update payment settings (admin only)"""
    try:
        data = request.get_json()
        payment_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'payment_settings.json')
        
        # Ensure data directory exists
        os.makedirs(os.path.dirname(payment_file), exist_ok=True)
        
        with open(payment_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        
        return jsonify({'success': True, 'message': 'Payment settings updated successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Public endpoint to get payment info for a specific submission
@content_bp.route('/public/payment-info/<int:submission_id>', methods=['GET'])
def get_payment_info(submission_id):
    """Get payment information for a specific submission"""
    try:
        # Get submission details
        submissions_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'submissions.json')
        with open(submissions_file, 'r', encoding='utf-8') as f:
            submissions = json.load(f)
        
        submission = None
        for sub in submissions:
            if sub['id'] == submission_id:
                submission = sub
                break
        
        if not submission:
            return jsonify({'error': 'Submission not found'}), 404
        
        # Get payment settings
        payment_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'payment_settings.json')
        with open(payment_file, 'r', encoding='utf-8') as f:
            payment_settings = json.load(f)
        
        # Calculate payment amount based on package
        package_prices = {
            'Gói Cơ Bản - Người tiêu dùng (200k/tháng)': 200000,
            'Gói Premium - Người tiêu dùng (500k/tháng)': 500000,
            'Gói Khởi Nghiệp - Nông dân (1M/tháng)': 1000000,
            'Gói Chuyên Nghiệp - Nông dân (3M/tháng)': 3000000,
            'Gói Doanh Nghiệp - Nông dân (8M/tháng)': 8000000
        }
        
        package_name = submission.get('package', '')
        amount = package_prices.get(package_name, 0)
        
        # Apply Early Bird discount (50% off)
        discounted_amount = amount // 2
        
        # Generate payment content
        payment_content = payment_settings['payment_content_template'].format(
            package_name=package_name.split(' - ')[0] if ' - ' in package_name else package_name,
            phone=submission.get('phone', '')
        )
        
        # Generate QR code URL
        qr_url = None
        if payment_settings['qr_settings']['enabled']:
            qr_template = payment_settings['qr_settings']['bank_qr_template']
            qr_url = qr_template.format(
                bank_code=payment_settings['qr_settings']['bank_code'],
                account_number=payment_settings['bank_account']['account_number'],
                template='compact2',
                amount=discounted_amount,
                content=payment_content,
                account_holder=payment_settings['bank_account']['account_holder']
            )
        
        return jsonify({
            'submission': submission,
            'payment_settings': payment_settings,
            'amount': amount,
            'discounted_amount': discounted_amount,
            'discount_percent': 50,
            'payment_content': payment_content,
            'qr_url': qr_url
        })
        
    except FileNotFoundError as e:
        return jsonify({'error': 'Required data file not found'}), 500
    except Exception as e:
        print(f"Error getting payment info: {e}")
        return jsonify({'error': 'Có lỗi xảy ra khi lấy thông tin thanh toán'}), 500


@content_bp.route('/submissions/<int:submission_id>', methods=['DELETE'])
@require_auth
def delete_submission(submission_id):
    """Delete a specific submission (admin only)"""
    try:
        submissions_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data', 'submissions.json')
        
        # Load existing submissions
        try:
            with open(submissions_file, 'r', encoding='utf-8') as f:
                submissions = json.load(f)
        except FileNotFoundError:
            return jsonify({'error': 'No submissions found'}), 404
        
        # Find and remove the submission
        original_length = len(submissions)
        submissions = [sub for sub in submissions if sub['id'] != submission_id]
        
        if len(submissions) == original_length:
            return jsonify({'error': 'Submission not found'}), 404
        
        # Save updated submissions
        with open(submissions_file, 'w', encoding='utf-8') as f:
            json.dump(submissions, f, ensure_ascii=False, indent=2)
        
        return jsonify({'success': True, 'message': 'Submission deleted successfully'})
        
    except Exception as e:
        print(f"Error deleting submission: {e}")
        return jsonify({'error': 'Có lỗi xảy ra khi xóa đăng ký'}), 500

