import { Booking } from "src/bookings/entities/booking.entity";
import { Review } from "src/reviews/entities/review.entity";
import { Room } from "src/rooms/entities/room.entity";
import { Wishlist } from "src/wishlist/entities/wishlist.entity";
import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum UserRole {
    GUEST = 'guest',
    HOST = 'host',
    ADMIN = 'admin'
}

export enum AuthProvider {
    LOCAL = 'local',
    GOOGLE = 'google',
    FACEBOOK = 'facebook'
}

@Entity('users')
@Index(['email'], {unique: true})
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({length: 100})
    fullName: string

    @Column({unique: true, length:255})
    email: string

    @Column({nullable: true, select: false})
    password: string

    @Column({nullable: true, length: 20})
    phone: string;

    @Column({nullable: true, length: 500})
    avatarUrl: string;

    @Column({type: 'text', nullable: true})
    bio: string;

    @Column({ type: 'enum', enum: UserRole, default: UserRole.GUEST })
    role: UserRole;

    @Column({type: 'enum', enum: AuthProvider, default: AuthProvider.LOCAL})
    authProvider: AuthProvider;

    @Column({nullable: true})
    authProviderId: string;

    @Column({nullable: true})
    emailVerifyAt: Date;

    @Column({default: true})
    isActive: boolean;

    @Column({nullable: true})
    lastLoginAt: Date;

    @Column({type: 'json', nullable: true})
    notificationPreferences: {
        email: boolean,
        sms: boolean,
        bookingUpdates: boolean,
        promotions: boolean
    }

    @Column({type: 'varchar', nullable: true, select: false })
    refreshToken: string | null;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Relations
    // @OneToMany(() => Room, (room) => room.host)
    // rooms: Room[];
    
    // @OneToMany(() => Booking, (booking) => booking.guest)
    // bookings: Booking[];
    
    // @OneToMany(() => Review, (review) => review.reviewer)
    // reviews: Review[];
    
    // @OneToMany(() => Wishlist, (wishlist) => wishlist.user)
    // wishlists: Wishlist[];
}
