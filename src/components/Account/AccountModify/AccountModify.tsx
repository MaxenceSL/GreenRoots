import { useEffect, useRef, useState } from "react";
import "./AccountModify.scss";
import axios from "axios";
import type IUser from "../../../@types/user";

function AccountModify() {

	const [connectedUser, setConnectedUser] = useState<IUser>({
		id_user: 0,
		password: "",
		email: "",
		first_name: "",
		last_name: "",
		user_role: "",
		street: "",
		zip_code: "",
		country: "",
		city: "",
	});

	const [formData, setFormData] = useState({
		last_name: connectedUser.last_name,
		first_name: connectedUser.first_name,
		email: connectedUser.email,
		street: connectedUser.street,
		zip_code: connectedUser.zip_code?.toString(),
		city: connectedUser.city,
		country: connectedUser.country,
	});

	const [passwordData, setPasswordData] = useState({
		newPassword: '',
		confirmPassword: ''
	  });
	
	  const [passwordError, setPasswordError] = useState('');

	const token = localStorage.getItem("token");

	const decoded = JSON.parse(atob(token!.split(".")[1]));

	const nameInputRef = useRef<HTMLInputElement>(null);

	//console.log('test', connectedUser);

	const fetchUserProfile = async (userId: number, token: string) => {
		try {
			const response = await axios.get(`/users/${userId}`, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			setConnectedUser(response.data);
			setFormData({
				last_name: response.data.last_name,
				first_name: response.data.first_name,
				email: response.data.email,
				street: response.data.street,
				zip_code: response.data.zip_code,
				city: response.data.city,
				country: response.data.country,
			});
		} catch (error) {
			console.error("Error fetching user profile:", error);
			throw error;
		}
	};

	console.log("formData :", formData);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setPasswordData((prev) => ({
		  ...prev,
		  [name]: value,
		}));
	  };
	
	  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
	
		// Vérification des mots de passe si nouveau mot de passe fourni
		if (passwordData.newPassword) {
		  if (passwordData.newPassword.length < 8) {
			setPasswordError('Le mot de passe doit faire au moins 8 caractères');
			return;
		  }
		  if (passwordData.newPassword !== passwordData.confirmPassword) {
			setPasswordError('Les mots de passe ne correspondent pas');
			return;
		  }
		}
	
		const form = e.currentTarget;
		const formData1 = new FormData(form);
		const zipConv = String(formData1.get('zip_code'));
	
		const updatedUser: Partial<IUser> = {
		  id_user: connectedUser.id_user,
		  email: formData1.get('email') as string,
		  first_name: formData1.get('first_name') as string,
		  last_name: formData1.get('last_name') as string,
		  street: formData1.get('street') as string,
		  zip_code: zipConv,
		  country: formData1.get('country') as string,
		  city: formData1.get('city') as string,
		};
	
		// Ajout du nouveau mot de passe seulement si fourni
		if (passwordData.newPassword) {
		  updatedUser.password = passwordData.newPassword;
		}
	
		try {
		  const response = await axios.put(
			`/users/${connectedUser.id_user}`,
			updatedUser,
			{
			  headers: {
				Authorization: `Bearer ${token}`,
			  }
			}
		  );
	   
		  setConnectedUser(response.data);
		} catch (error) {
		  console.error('Error updating user:', error);
		  setPasswordError('Erreur lors de la mise à jour');
		}
	  };

	useEffect(() => {
		fetchUserProfile(decoded.userId, token!);
	}, []);

	useEffect(() => {
		if (nameInputRef.current) {
			nameInputRef.current.focus();
		}
	}, []);

	return (
		<>
			<div className="accountModify-container">
				<p className="accountModify-container-profil">
					Bonjour{" "}
					<strong className="accountModify-container-profil-name">
						{connectedUser?.first_name} {connectedUser?.last_name}
					</strong>{" "}
					!
				</p>
				<form className="accountModify-container-form" onSubmit={handleSubmit}>
					<h1 className="accountModify-container-form-h1">
						Modifier mon profil
					</h1>
					<input
						id="last_name"
						className="accountModify-container-form-input"
						type="text"
						name="last_name"
						value={formData.last_name}
						onChange={handleChange}
						ref={nameInputRef}
					/>

					<input
						id="first_name"
						className="accountModify-container-form-input"
						type="text"
						name="first_name"
						value={formData.first_name}
						onChange={handleChange}
					/>

					<input
						id="email"
						className="accountModify-container-form-input"
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
					/>

					<input
						id="password"
						className="accountModify-container-form-input espace"
						type="password"
						name="newPassword"
						value={passwordData.newPassword}
						onChange={handlePasswordChange}
						placeholder="Nouveau mot de passe"
					/>
					<label className="password-label" htmlFor="newPassword">
						(laisser vide pour ne pas changer)
					</label>

					{passwordData.newPassword && (
						<div className="field-info">
							<label className="label" htmlFor="confirmPassword">
								Confirmer le nouveau mot de passe
							</label>
							<input
								className="input"
								type="password"
								name="confirmPassword"
								value={passwordData.confirmPassword}
								onChange={handlePasswordChange}
								placeholder="Confirmer le mot de passe"
							/>
						</div>
					)}

					{passwordError && (
						<div className="error-message">{passwordError}</div>
					)}

					<h1 className="accountModify-container-form-h1 space">Mon adresse</h1>
					<input
						id="street"
						className="accountModify-container-form-input"
						type="text"
						name="street"
						value={formData.street}
						onChange={handleChange}
					/>

					<input
						id="zip_code"
						className="accountModify-container-form-input"
						type="text"
						name="zip_code"
						value={formData.zip_code}
						onChange={handleChange}
					/>

					<input
						id="city"
						className="accountModify-container-form-input"
						type="text"
						name="city"
						value={formData.city}
						onChange={handleChange}
					/>

					<input
						id="country"
						className="accountModify-container-form-input"
						type="text"
						name="country"
						value={formData.country}
						onChange={handleChange}
					/>

					<div className="control">
						<button
							className="accountModify-container-button-cancel"
							type="button"
						>
							Annuler
						</button>
						<button
							className="accountModify-container-button-validate"
							type="submit"
						>
							Modifier mes informations
						</button>
					</div>
				</form>
			</div>
		</>
	);
}

export default AccountModify;
